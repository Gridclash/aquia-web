"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/config/site";

export interface PortalStageConfig {
  id: string;
  indexLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  /** Normalized Caribbean Sea horizon anchor (0..1) used to optically lock zoom-in -> match-cut -> zoom-out */
  seaAnchorX: number;
  seaAnchorY: number;
}

export const PORTAL_STAGES: PortalStageConfig[] = [
  {
    id: "arrival",
    indexLabel: "01",
    eyebrow: "WEST END, ANGUILLA · 15,000 SQ. FT. OCEANFRONT ESTATE",
    title: "Arrival at AQUIA",
    subtitle: "7 Bedrooms · 9.5 Bathrooms · 2 Private Pools & Wellness Spa",
    image: SITE.photos.infinityHero,
    alt: "AQUIA Anguilla Oceanfront Infinity Pool and Caribbean Sea Horizon",
    seaAnchorX: 0.62,
    seaAnchorY: 0.49,
  },
  {
    id: "oceanfront",
    indexLabel: "02",
    eyebrow: "STAGE 02 · OCEANFRONT LIVING",
    title: "300° Caribbean Horizon",
    subtitle: "Heated Outdoor Infinity Pool · Sun Decks · Private Seafront Cliffs",
    image: SITE.photos.rooftopDining,
    alt: "AQUIA Anguilla 300-Degree Oceanfront Rooftop Terrace",
    seaAnchorX: 0.52,
    seaAnchorY: 0.52,
  },
  {
    id: "sanctuary",
    indexLabel: "03",
    eyebrow: "STAGE 03 · PRIVATE SANCTUARY",
    title: "Designed for Complete Privacy",
    subtitle: "Indoor Spa Cold-Plunge Pool · Private Sauna · Automated Smart Estate",
    image: SITE.photos.outdoorLiving,
    alt: "AQUIA Anguilla Oceanfront Pavilion Sanctuary",
    seaAnchorX: 0.64,
    seaAnchorY: 0.53,
  },
];

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface PortalZoomHeroProps {
  onOpenConcierge: () => void;
}

export default function PortalZoomHero({ onOpenConcierge }: PortalZoomHeroProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stage1Ref = useRef<HTMLDivElement | null>(null);
  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const stage3Ref = useRef<HTMLDivElement | null>(null);
  const logoPortalRef = useRef<HTMLDivElement | null>(null);
  const caption1Ref = useRef<HTMLDivElement | null>(null);
  const caption2Ref = useRef<HTMLDivElement | null>(null);
  const caption3Ref = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeStage, setActiveStage] = useState(0);
  const activeStageRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let currentProgress = -1;
    let targetProgress = 0;

    const computeTarget = () => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const travel = Math.max(1, track.offsetHeight - window.innerHeight);
      return clamp01(-rect.top / travel);
    };

    const applyFrame = (p: number) => {
      const nextIdx = p < 0.34 ? 0 : p < 0.72 ? 1 : 2;
      if (nextIdx !== activeStageRef.current) {
        activeStageRef.current = nextIdx;
        setActiveStage(nextIdx);
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, p).toFixed(4)})`;
      }

      // Clean cross-dissolve fallback for prefers-reduced-motion
      if (prefersReduced) {
        const s2Alpha = smoothstep(0.28, 0.44, p);
        const s3Alpha = smoothstep(0.66, 0.84, p);
        if (stage1Ref.current) {
          stage1Ref.current.style.visibility = s2Alpha >= 0.99 ? "hidden" : "visible";
          stage1Ref.current.style.opacity = String(1 - s2Alpha);
          stage1Ref.current.style.transform = "translate3d(0,0,0) scale(1)";
        }
        if (stage2Ref.current) {
          stage2Ref.current.style.visibility =
            s2Alpha <= 0.01 || s3Alpha >= 0.99 ? "hidden" : "visible";
          stage2Ref.current.style.opacity = String(s2Alpha * (1 - s3Alpha));
          stage2Ref.current.style.transform = "translate3d(0,0,0) scale(1)";
        }
        if (stage3Ref.current) {
          stage3Ref.current.style.visibility = s3Alpha <= 0.01 ? "hidden" : "visible";
          stage3Ref.current.style.opacity = String(s3Alpha);
          stage3Ref.current.style.transform = "translate3d(0,0,0) scale(1)";
        }
        if (logoPortalRef.current) {
          logoPortalRef.current.style.opacity = String(1 - smoothstep(0.05, 0.24, p));
          logoPortalRef.current.style.transform = "translate3d(0,0,0) scale(1)";
        }
        if (caption1Ref.current) caption1Ref.current.style.opacity = String(1 - smoothstep(0.14, 0.28, p));
        if (caption2Ref.current) {
          caption2Ref.current.style.opacity = String(
            smoothstep(0.38, 0.48, p) * (1 - smoothstep(0.58, 0.68, p))
          );
        }
        if (caption3Ref.current) caption3Ref.current.style.opacity = String(smoothstep(0.8, 0.92, p));
        return;
      }

      // ─────────────────────────────────────────────────────────────────────────
      // FULL-BLEED HORIZON-LOCKED SEA MATCH-CUT (ZERO FLOATING BOX):
      // 0.00 -> 0.34 : Stage 1 zooms deep INTO its turquoise Caribbean Sea horizon (1.00x -> 2.85x)
      // 0.24 -> 0.38 : Full-bleed seamless sea match-cut dissolve into Stage 2 (already zoomed 2.35x into its matching sea!)
      // 0.32 -> 0.52 : Stage 2 zooms OUT from the sea (2.35x -> 1.00x) to reveal the full 300° Rooftop Terrace!
      // 0.52 -> 0.74 : Stage 2 pauses briefly then zooms forward INTO the sea horizon (1.00x -> 2.75x)
      // 0.66 -> 0.80 : Full-bleed seamless sea match-cut dissolve into Stage 3 (already zoomed 2.35x into its matching sea!)
      // 0.74 -> 0.96 : Stage 3 zooms OUT from the sea (2.35x -> 1.00x) to reveal the full Oceanfront Sanctuary!
      // ─────────────────────────────────────────────────────────────────────────

      // STAGE 1: Zooms straight into the turquoise sea & horizon (1.00 -> 2.85x), then culled once Stage 2 owns 100% of screen
      const s1ZoomT = smoothstep(0.0, 0.36, p);
      const s1Scale = 1 + s1ZoomT * 1.85;
      // Steeper, crisper sea match-cut dissolve (0.27 -> 0.35) so architectural columns never ghost
      const s1FadeOut = smoothstep(0.27, 0.35, p);
      const s1Opacity = 1 - s1FadeOut;
      if (stage1Ref.current) {
        stage1Ref.current.style.visibility = s1Opacity <= 0.005 ? "hidden" : "visible";
        stage1Ref.current.style.opacity = s1Opacity.toFixed(4);
        stage1Ref.current.style.transform = `translate3d(0, 0, 0) scale(${s1Scale.toFixed(4)})`;
      }

      // Metallic Gold AQUIA Emblem: smoothly expands past the viewport as you glide forward into the sea
      if (logoPortalRef.current) {
        const logoT = smoothstep(0.0, 0.24, p);
        const logoScale = 1 + logoT * 2.4;
        const logoOpacity = 1 - smoothstep(0.08, 0.23, p);
        logoPortalRef.current.style.visibility = logoOpacity <= 0.005 ? "hidden" : "visible";
        logoPortalRef.current.style.opacity = logoOpacity.toFixed(4);
        logoPortalRef.current.style.transform = `translate3d(0, 0, 0) scale(${logoScale.toFixed(4)})`;
      }

      // STAGE 2: Enters ALREADY full-bleed zoomed deep into its matching sea horizon (2.35x),
      // pulls back (zooms OUT 2.35x -> 1.00x) to reveal the 300° Rooftop Terrace,
      // then glides back INTO the sea (1.00x -> 2.75x) for the second match-cut!
      const s2In = smoothstep(0.27, 0.35, p);
      const s2Out = smoothstep(0.69, 0.77, p);
      const s2Opacity = s2In * (1 - s2Out);
      const s2PullBack = smoothstep(0.29, 0.5, p); // 2.35 -> 1.00
      const s2PushIn = smoothstep(0.54, 0.78, p); // 1.00 -> 2.75
      const s2Scale = 2.35 - s2PullBack * 1.35 + s2PushIn * 1.75;

      if (stage2Ref.current) {
        stage2Ref.current.style.visibility = s2Opacity <= 0.005 ? "hidden" : "visible";
        stage2Ref.current.style.opacity = s2Opacity.toFixed(4);
        stage2Ref.current.style.transform = `translate3d(0, 0, 0) scale(${s2Scale.toFixed(4)})`;
      }

      // STAGE 3: Enters ALREADY full-bleed zoomed into its matching sea horizon (2.35x),
      // then pulls back (zooms OUT 2.35x -> 1.00x) to reveal the complete Oceanfront Sanctuary!
      const s3In = smoothstep(0.69, 0.77, p);
      const s3PullBack = smoothstep(0.71, 0.96, p); // 2.35 -> 1.00
      const s3Scale = 2.35 - s3PullBack * 1.35;

      if (stage3Ref.current) {
        stage3Ref.current.style.visibility = s3In <= 0.005 ? "hidden" : "visible";
        stage3Ref.current.style.opacity = s3In.toFixed(4);
        stage3Ref.current.style.transform = `translate3d(0, 0, 0) scale(${s3Scale.toFixed(4)})`;
      }

      // Stage editorial captions appear ONLY when each space has zoomed out and settled into view
      if (caption1Ref.current) {
        const c1 = 1 - smoothstep(0.04, 0.18, p);
        caption1Ref.current.style.opacity = c1.toFixed(4);
        caption1Ref.current.style.transform = `translate3d(0, ${(-p * 50).toFixed(1)}px, 0)`;
        caption1Ref.current.style.pointerEvents = c1 > 0.2 ? "auto" : "none";
      }
      if (caption2Ref.current) {
        const c2 = smoothstep(0.42, 0.5, p) * (1 - smoothstep(0.57, 0.65, p));
        caption2Ref.current.style.opacity = c2.toFixed(4);
        caption2Ref.current.style.transform = `translate3d(0, ${((1 - c2) * 16).toFixed(1)}px, 0)`;
      }
      if (caption3Ref.current) {
        const c3 = smoothstep(0.84, 0.94, p);
        caption3Ref.current.style.opacity = c3.toFixed(4);
        caption3Ref.current.style.transform = `translate3d(0, ${((1 - c3) * 18).toFixed(1)}px, 0)`;
        caption3Ref.current.style.pointerEvents = c3 > 0.2 ? "auto" : "none";
      }
    };

    const tick = () => {
      targetProgress = computeTarget();
      if (currentProgress < 0) {
        currentProgress = targetProgress;
      } else {
        const diff = targetProgress - currentProgress;
        currentProgress = Math.abs(diff) < 0.0003 ? targetProgress : currentProgress + diff * 0.065;
      }
      applyFrame(currentProgress);
      if (Math.abs(targetProgress - currentProgress) >= 0.0003) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    targetProgress = computeTarget();
    currentProgress = targetProgress;
    applyFrame(currentProgress);

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const [s1, s2, s3] = PORTAL_STAGES;

  return (
    <section
      ref={trackRef}
      aria-label="AQUIA Anguilla Horizon Match-Cut Fly-Through"
      className="relative h-[520svh] w-full max-w-full bg-[#07080a]"
    >
      <div className="sticky top-0 h-[100svh] min-h-[600px] w-full max-w-full overflow-hidden bg-[#07080a]">
        {/* ── STAGE 1: WIDE ARRIVAL -> ZOOMS INTO CARIBBEAN SEA HORIZON ── */}
        <div
          ref={stage1Ref}
          className="absolute inset-0 will-change-transform"
          style={{
            transformOrigin: `${s1.seaAnchorX * 100}% ${s1.seaAnchorY * 100}%`,
            transform: "translate3d(0, 0, 0) scale(1)",
          }}
        >
          <img
            src={s1.image}
            alt={s1.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/25 to-[#07080a]/45" />
        </div>

        {/* ── STAGE 2: FULL-BLEED SEA MATCH-CUT -> ZOOMS OUT TO 300° ROOFTOP TERRACE ── */}
        <div
          ref={stage2Ref}
          className="absolute inset-0 will-change-transform"
          style={{
            visibility: "hidden",
            opacity: 0,
            transformOrigin: `${s2.seaAnchorX * 100}% ${s2.seaAnchorY * 100}%`,
            transform: "translate3d(0, 0, 0) scale(2.35)",
          }}
        >
          <img
            src={s2.image}
            alt={s2.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/85 via-[#07080a]/15 to-[#07080a]/40" />
        </div>

        {/* ── STAGE 3: FULL-BLEED SEA MATCH-CUT -> ZOOMS OUT TO EVENING SANCTUARY ── */}
        <div
          ref={stage3Ref}
          className="absolute inset-0 will-change-transform"
          style={{
            visibility: "hidden",
            opacity: 0,
            transformOrigin: `${s3.seaAnchorX * 100}% ${s3.seaAnchorY * 100}%`,
            transform: "translate3d(0, 0, 0) scale(2.35)",
          }}
        >
          <img
            src={s3.image}
            alt={s3.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/90 via-[#07080a]/20 to-[#07080a]/40" />
        </div>

        {/* ── STAGE 1 METALLIC GOLD AQUIA EMBLEM (LIFTED INTO CLEAN SKY WITH SEAMLESS FEATHERED SCRIM) ── */}
        <div
          ref={logoPortalRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pb-48 sm:pb-52 text-center will-change-transform"
          style={{ transformOrigin: "50% 38%", transform: "translate3d(0, 0, 0) scale(1)" }}
        >
          <div className="relative flex flex-col items-center px-8 py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-28"
              style={{
                background:
                  "radial-gradient(ellipse 62% 54% at center, rgba(7,8,10,0.28) 0%, rgba(7,8,10,0.10) 42%, transparent 70%)",
              }}
            />
            <p className="relative z-10 mb-3 text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-[#dec28e] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              West End · Anguilla
            </p>
            <img
              src="/brand/aquia-logo-gold.png"
              alt="AQUIA Ocean Villa & Spa"
              className="relative z-10 h-28 sm:h-36 md:h-40 w-auto max-w-[82vw] object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.88)]"
            />
            <div className="relative z-10 mt-4 h-px w-16 bg-gradient-to-r from-transparent via-[#dec28e]/85 to-transparent" />
            <p className="relative z-10 mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/95 drop-shadow-[0_2px_14px_rgba(0,0,0,0.92)]">
              15,000 sq. ft. Oceanfront Estate
            </p>
          </div>
        </div>

        {/* ── STAGE 1 BOTTOM BAR & CTAs (0% SCROLL — UNIFIED PILL RADII, ZERO DUPLICATE MOBILE BAR) ── */}
        <div
          ref={caption1Ref}
          className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-7xl px-5 pb-10 sm:px-10 sm:pb-12"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#dec28e]">
                {SITE.directSavingsHeadline}
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-white/90">
                7 Bedrooms · 9.5 Bathrooms · 2 Private Pools, Spa &amp; Hot Tub · From $4,200 / night
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE.bookingEngineBase}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#c9a96e] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#090a0c] font-semibold hover:bg-[#dec28e] transition-colors"
              >
                Book Direct
              </a>
              <button
                type="button"
                onClick={onOpenConcierge}
                className="rounded-full border border-white/35 bg-black/35 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-sm hover:border-[#dec28e] transition-colors"
              >
                Curate Stay
              </button>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center sm:justify-start gap-2 text-[10px] uppercase tracking-[0.3em] text-white/65">
            <span className="inline-block h-px w-6 bg-[#dec28e]/70" />
            <span>Scroll to glide across the estate</span>
          </div>
        </div>

        {/* ── STAGE 2 EDITORIAL CAPTION (APPEARS ONCE STAGE 2 ZOOMS OUT INTO PLACE) ── */}
        <div
          ref={caption2Ref}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto max-w-7xl px-5 pb-20 sm:px-10 sm:pb-14"
          style={{ opacity: 0 }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#dec28e]">{s2.eyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-light text-white tracking-tight">
            {s2.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-white/85">{s2.subtitle}</p>
        </div>

        {/* ── STAGE 3 EDITORIAL CAPTION & RELEASE CTAs (APPEARS ONCE STAGE 3 ZOOMS OUT INTO PLACE) ── */}
        <div
          ref={caption3Ref}
          className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-7xl px-5 pb-20 sm:px-10 sm:pb-14"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#dec28e]">{s3.eyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-light text-white tracking-tight">
            {s3.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-white/85">{s3.subtitle}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#rates"
              className="rounded-full bg-[#c9a96e] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#090a0c] font-semibold hover:bg-[#dec28e] transition-colors"
            >
              View Per-Night Rates
            </a>
            <a
              href={SITE.bookingEngineBase}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/35 bg-black/40 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-sm hover:border-[#dec28e] transition-colors"
            >
              Book Direct · Save up to 20%
            </a>
          </div>
        </div>

        {/* ── SUBTLE STAGE RAIL INDICATOR (DESKTOP RIGHT EDGE) ── */}
        <div className="pointer-events-none hidden sm:flex absolute right-8 top-1/2 z-20 -translate-y-1/2 flex-col items-center gap-3">
          <div className="h-20 w-[2px] bg-white/20 overflow-hidden rounded-full">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-top bg-[#dec28e] will-change-transform"
              style={{ transform: "scaleY(0.06)" }}
            />
          </div>
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#dec28e]">
            {PORTAL_STAGES[activeStage]?.indexLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
