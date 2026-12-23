"use client";

import { useEffect, useRef } from "react";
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
    subtitle: "7 Bedrooms · 9.5 Bathrooms · 2 Private Pools, Spa & Hot Tub",
    image: SITE.photos.infinityHero,
    alt: "AQUIA Anguilla Oceanfront Infinity Pool and Caribbean Sea Horizon",
    seaAnchorX: 0.62,
    seaAnchorY: 0.49,
  },
  {
    id: "oceanfront",
    indexLabel: "02",
    eyebrow: "PRIVATE OCEANFRONT POINT · 360° SEA VIEWS · WEST END, ANGUILLA",
    title: "360° Oceanfront Point",
    subtitle: "Directly on the Water on 3 Sides · Ocean Views Across the Island on the 4th · 2 Private Pools & Spa",
    image: SITE.photos.rooftopDining,
    alt: "AQUIA Anguilla 360-Degree Oceanfront Rooftop Terrace",
    seaAnchorX: 0.52,
    seaAnchorY: 0.52,
  },
];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

interface PortalZoomHeroProps {
  onOpenConcierge: () => void;
}

export default function PortalZoomHero({ onOpenConcierge }: PortalZoomHeroProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stage1Ref = useRef<HTMLDivElement | null>(null);
  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const logoPortalRef = useRef<HTMLDivElement | null>(null);
  const shimmerRef = useRef<HTMLDivElement | null>(null);
  const caption1Ref = useRef<HTMLDivElement | null>(null);
  const caption2Ref = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const stageLabelRef = useRef<HTMLSpanElement | null>(null);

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
      const travel = track.offsetHeight - window.innerHeight;
      if (travel <= 0) return 0;
      return clamp(-rect.top / travel, 0, 1);
    };

    const applyFrame = (p: number) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, p).toFixed(4)})`;
      }
      if (stageLabelRef.current) {
        stageLabelRef.current.textContent = p < 0.48 ? "01" : "02";
      }

      if (prefersReduced) {
        const s2Alpha = smoothstep(0.35, 0.65, p);
        if (stage1Ref.current) {
          stage1Ref.current.style.visibility = s2Alpha >= 0.99 ? "hidden" : "visible";
          stage1Ref.current.style.opacity = (1 - s2Alpha).toFixed(4);
          stage1Ref.current.style.transform = "translate3d(0,0,0) scale(1)";
        }
        if (stage2Ref.current) {
          stage2Ref.current.style.visibility = s2Alpha <= 0.01 ? "hidden" : "visible";
          stage2Ref.current.style.opacity = s2Alpha.toFixed(4);
          stage2Ref.current.style.transform = "translate3d(0,0,0) scale(1)";
        }
        if (logoPortalRef.current) {
          const lo = 1 - smoothstep(0.12, 0.35, p);
          logoPortalRef.current.style.opacity = lo.toFixed(4);
          logoPortalRef.current.style.visibility = lo <= 0.01 ? "hidden" : "visible";
        }
        if (caption1Ref.current) {
          const c1 = 1 - smoothstep(0.12, 0.32, p);
          caption1Ref.current.style.opacity = c1.toFixed(4);
          caption1Ref.current.style.pointerEvents = c1 > 0.2 ? "auto" : "none";
        }
        if (caption2Ref.current) {
          const c2 = smoothstep(0.55, 0.8, p);
          caption2Ref.current.style.opacity = c2.toFixed(4);
          caption2Ref.current.style.pointerEvents = c2 > 0.2 ? "auto" : "none";
        }
        return;
      }

      // ─────────────────────────────────────────────────────────────────────────
      // CLEAN 2-STAGE HORIZON-LOCKED CARIBBEAN SEA MATCH-CUT:
      // 0.00 -> 0.54 : Stage 1 zooms gracefully INTO the turquoise Caribbean Sea (1.00x -> 2.45x)
      // 0.40 -> 0.54 : Seamless full-bleed sea match-cut dissolve with subtle golden atmospheric veil
      // 0.44 -> 0.88 : Stage 2 pulls smoothly BACK OUT from the matching sea (2.15x -> 1.00x)
      // 0.88 -> 1.00 : Calm architectural hold on the 360° Rooftop Terrace before releasing scroll
      // ─────────────────────────────────────────────────────────────────────────

      const s1ZoomT = smoothstep(0.0, 0.54, p);
      const s1Scale = 1 + s1ZoomT * 1.45;
      const s1FadeOut = smoothstep(0.4, 0.54, p);
      const s1Opacity = 1 - s1FadeOut;

      if (stage1Ref.current) {
        stage1Ref.current.style.visibility = s1Opacity <= 0.005 ? "hidden" : "visible";
        stage1Ref.current.style.opacity = s1Opacity.toFixed(4);
        stage1Ref.current.style.transform = `translate3d(0, 0, 0) scale(${s1Scale.toFixed(4)})`;
      }

      // Metallic Gold AQUIA Emblem glides smoothly past the frame as you enter the sea
      if (logoPortalRef.current) {
        const logoT = smoothstep(0.0, 0.36, p);
        const logoScale = 1 + logoT * 2.1;
        const logoOpacity = 1 - smoothstep(0.14, 0.34, p);
        logoPortalRef.current.style.visibility = logoOpacity <= 0.005 ? "hidden" : "visible";
        logoPortalRef.current.style.opacity = logoOpacity.toFixed(4);
        logoPortalRef.current.style.transform = `translate3d(0, 0, 0) scale(${logoScale.toFixed(4)})`;
      }

      // Subtle atmospheric golden sea-mist veil right at the match-cut apex (0.36 -> 0.47 -> 0.58)
      if (shimmerRef.current) {
        const veilIn = smoothstep(0.36, 0.47, p);
        const veilOut = 1 - smoothstep(0.47, 0.58, p);
        const veilAlpha = veilIn * veilOut * 0.22;
        shimmerRef.current.style.opacity = veilAlpha.toFixed(4);
      }

      // Stage 2: Enters zoomed into matching sea horizon (2.15x) and pulls back smoothly to 1.00x
      const s2In = smoothstep(0.4, 0.54, p);
      const s2PullBack = smoothstep(0.44, 0.88, p);
      const s2Scale = 2.15 - s2PullBack * 1.15;

      if (stage2Ref.current) {
        stage2Ref.current.style.visibility = s2In <= 0.005 ? "hidden" : "visible";
        stage2Ref.current.style.opacity = s2In.toFixed(4);
        stage2Ref.current.style.transform = `translate3d(0, 0, 0) scale(${s2Scale.toFixed(4)})`;
      }

      // Stage 1 bottom bar fades gently out as scroll begins
      if (caption1Ref.current) {
        const c1 = 1 - smoothstep(0.06, 0.24, p);
        caption1Ref.current.style.opacity = c1.toFixed(4);
        caption1Ref.current.style.transform = `translate3d(0, ${(-p * 42).toFixed(1)}px, 0)`;
        caption1Ref.current.style.pointerEvents = c1 > 0.2 ? "auto" : "none";
      }

      // Stage 2 final editorial reveal settles cleanly as the 360° terrace comes into full view
      if (caption2Ref.current) {
        const c2 = smoothstep(0.7, 0.88, p);
        caption2Ref.current.style.opacity = c2.toFixed(4);
        caption2Ref.current.style.transform = `translate3d(0, ${((1 - c2) * 18).toFixed(1)}px, 0)`;
        caption2Ref.current.style.pointerEvents = c2 > 0.2 ? "auto" : "none";
      }
    };

    const tick = () => {
      targetProgress = computeTarget();
      if (currentProgress < 0) {
        currentProgress = targetProgress;
      } else {
        const diff = targetProgress - currentProgress;
        currentProgress = Math.abs(diff) < 0.0003 ? targetProgress : currentProgress + diff * 0.075;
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

  const [s1, s2] = PORTAL_STAGES;

  return (
    <section
      ref={trackRef}
      aria-label="AQUIA Anguilla Horizon Match-Cut Fly-Through"
      className="relative h-[320svh] w-full max-w-full bg-[#07080a]"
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

        {/* ── STAGE 2: FULL-BLEED SEA MATCH-CUT -> ZOOMS OUT TO 360° ROOFTOP TERRACE ── */}
        <div
          ref={stage2Ref}
          className="absolute inset-0 will-change-transform"
          style={{
            visibility: "hidden",
            opacity: 0,
            transformOrigin: `${s2.seaAnchorX * 100}% ${s2.seaAnchorY * 100}%`,
            transform: "translate3d(0, 0, 0) scale(2.15)",
          }}
        >
          <img
            src={s2.image}
            alt={s2.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/90 via-[#07080a]/20 to-[#07080a]/40" />
        </div>

        {/* ── SUBTLE ATMOSPHERIC HORIZON VEIL AT THE MATCH-CUT APEX ── */}
        <div
          ref={shimmerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[8]"
          style={{
            opacity: 0,
            background:
              "radial-gradient(ellipse 80% 55% at 56% 50%, rgba(222,194,142,0.45) 0%, rgba(10,24,36,0.35) 60%, transparent 100%)",
          }}
        />

        {/* ── STAGE 1 METALLIC GOLD AQUIA EMBLEM (LIFTED INTO CLEAN BLUE SKY WITH SEAMLESS FEATHERED SCRIM) ── */}
        <div
          ref={logoPortalRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pb-64 sm:pb-64 text-center will-change-transform"
          style={{ transformOrigin: "50% 34%", transform: "translate3d(0, 0, 0) scale(1)" }}
        >
          <div className="relative flex flex-col items-center px-8 py-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-32"
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at center, rgba(7,8,10,0.34) 0%, rgba(7,8,10,0.14) 44%, transparent 72%)",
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

        {/* ── STAGE 1 BOTTOM BAR & CTAs (0% SCROLL) ── */}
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
                7 Bedrooms · 9.5 Bathrooms · 2 Private Pools, Spa &amp; Hot Tub · From $5,800 / night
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

        {/* ── STAGE 2 FINAL EDITORIAL REVEAL (360° CARIBBEAN HORIZON) ── */}
        <div
          ref={caption2Ref}
          className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-7xl px-5 pb-20 sm:px-10 sm:pb-14"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#dec28e]">{s2.eyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-white font-light tracking-tight">
            {s2.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-white/85">{s2.subtitle}</p>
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

        {/* ── MINIMAL RIGHT-EDGE STAGE INDICATOR (01 / 02) ── */}
        <div className="pointer-events-none absolute right-4 sm:right-8 top-1/2 z-30 -translate-y-1/2 flex flex-col items-center gap-3">
          <div className="h-24 w-px bg-white/20 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-top bg-[#dec28e]"
              style={{ transform: "scaleY(0.06)" }}
            />
          </div>
          <span
            ref={stageLabelRef}
            className="font-mono text-[10px] tracking-[0.22em] text-[#dec28e]"
          >
            01
          </span>
        </div>
      </div>
    </section>
  );
}
