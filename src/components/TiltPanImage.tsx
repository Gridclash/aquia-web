"use client";

import { useEffect, useRef, useState } from "react";

type GyroPermissionState = "unknown" | "needs-ios-prompt" | "granted" | "denied" | "unsupported";

interface DeviceOrientationEventWithPermission extends DeviceOrientationEvent {
  requestPermission?: () => Promise<"granted" | "denied">;
}

// ── GLOBAL SHARED GYROSCOPE PERMISSION STORE (unlocks all <TiltPanImage /> instances at once) ──
let globalGyroState: GyroPermissionState = "unknown";
const gyroSubscribers = new Set<(state: GyroPermissionState) => void>();

function setGlobalGyroState(next: GyroPermissionState) {
  globalGyroState = next;
  gyroSubscribers.forEach((fn) => fn(next));
}

function detectInitialGyroState(): GyroPermissionState {
  if (typeof window === "undefined") return "unknown";
  if (globalGyroState !== "unknown") return globalGyroState;
  if (!("DeviceOrientationEvent" in window)) return "unsupported";
  const doe = window.DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
  if (typeof doe?.requestPermission === "function") {
    return "needs-ios-prompt";
  }
  return "granted";
}

export async function requestGlobalGyroPermission(): Promise<GyroPermissionState> {
  if (typeof window === "undefined" || !("DeviceOrientationEvent" in window)) {
    setGlobalGyroState("unsupported");
    return "unsupported";
  }
  const doe = window.DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
  if (typeof doe?.requestPermission !== "function") {
    setGlobalGyroState("granted");
    return "granted";
  }
  try {
    const res = await doe.requestPermission();
    const next: GyroPermissionState = res === "granted" ? "granted" : "denied";
    setGlobalGyroState(next);
    return next;
  } catch {
    setGlobalGyroState("denied");
    return "denied";
  }
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

export interface TiltPanImageProps {
  src: string;
  alt: string;
  /** Container classes (e.g. "h-[74svh] md:h-[62vh]" or "aspect-[4/5] sm:aspect-[16/9]") */
  className?: string;
  /** Inner img classes for non-portrait viewports */
  imgClassName?: string;
  /** Horizontal overscan multiplier on mobile portrait (1.35 - 1.65, default 1.52) */
  overscan?: number;
  /** Optional subtle caption or overlay rendered inside the frame */
  children?: React.ReactNode;
  /** Disable horizontal finger-drag panning (use inside horizontal swipe carousels so swipe flicks slides while gyroscope tilt still pans) */
  disableTouchPan?: boolean;
  /** Hide the bottom 1px hairline pan indicator (e.g. when carousel dots occupy the bottom edge) */
  hideIndicator?: boolean;
  /** Placement of the iOS gyro permission badge (default "bottom", or "top-left" when bottom captions are present) */
  badgePosition?: "bottom" | "top-left";
}

export default function TiltPanImage({
  src,
  alt,
  className = "aspect-[4/5] md:aspect-[16/9]",
  imgClassName = "",
  overscan = 1.52,
  children,
  disableTouchPan = false,
  hideIndicator = false,
  badgePosition = "bottom",
}: TiltPanImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const naturalRatioRef = useRef<number>(1.5);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  const [isMobilePortrait, setIsMobilePortrait] = useState(false);
  const [gyroState, setGyroState] = useState<GyroPermissionState>("unknown");
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Physics refs (zero React re-renders during 60fps rAF loop)
  const targetNormRef = useRef(0); // -1 (far left) .. +1 (far right)
  const currentNormRef = useRef(0);
  const baselineGammaRef = useRef<number | null>(null);
  const filteredGammaRef = useRef<number | null>(null);
  const touchOffsetRef = useRef(0);
  const touchInteractedRef = useRef(false);
  const gyroActiveRef = useRef(false);
  const inViewRef = useRef(false);
  const startLoopRef = useRef<(() => void) | null>(null);
  const touchStateRef = useRef<{
    active: boolean;
    lockedAxis: "none" | "x" | "y";
    startX: number;
    startY: number;
    startNorm: number;
  }>({ active: false, lockedAxis: "none", startX: 0, startY: 0, startNorm: 0 });

  const safeOverscan = clamp(overscan, 1.35, 1.65);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqPortrait = window.matchMedia("(max-width: 768px) and (orientation: portrait)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMedia = () => {
      setIsMobilePortrait(mqPortrait.matches);
      setIsReducedMotion(mqReduced.matches);
    };
    updateMedia();
    setGyroState(detectInitialGyroState());

    const sub = (next: GyroPermissionState) => setGyroState(next);
    gyroSubscribers.add(sub);

    mqPortrait.addEventListener("change", updateMedia);
    mqReduced.addEventListener("change", updateMedia);
    return () => {
      gyroSubscribers.delete(sub);
      mqPortrait.removeEventListener("change", updateMedia);
      mqReduced.removeEventListener("change", updateMedia);
    };
  }, []);

  useEffect(() => {
    if (!isMobilePortrait || isReducedMotion) {
      if (trackRef.current) {
        trackRef.current.style.transform = "translate3d(0px, 0, 0)";
      }
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let lastTime = performance.now();

    const applyTransform = (norm: number) => {
      const el = containerRef.current;
      const track = trackRef.current;
      if (!el || !track) return;
      const img = imgRef.current;
      if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
        naturalRatioRef.current = img.naturalWidth / img.naturalHeight;
      }
      const cw = el.clientWidth;
      const ch = el.clientHeight;
      // Full natural width of the landscape photo at the container's height -> pans 100% edge-to-edge across entire image
      const fullWidthPx = Math.max(cw * safeOverscan, ch * naturalRatioRef.current);
      const maxTravelPx = Math.max(0, (fullWidthPx - cw) / 2);
      track.style.width = `${fullWidthPx.toFixed(1)}px`;
      track.style.left = `${(-maxTravelPx).toFixed(1)}px`;
      const xPx = -norm * maxTravelPx;
      track.style.transform = `translate3d(${xPx.toFixed(2)}px, 0, 0)`;

      // Subtle 6px counter-parallax on foreground overlay typography for optical depth
      if (overlayRef.current) {
        const counterPx = norm * 6;
        overlayRef.current.style.transform = `translate3d(${counterPx.toFixed(2)}px, 0, 0)`;
      }

      if (thumbRef.current) {
        // Hairline 24px indicator glides along a 72px track (-24px .. +24px)
        const thumbShift = norm * 24;
        thumbRef.current.style.transform = `translate3d(${thumbShift.toFixed(2)}px, 0, 0)`;
      }
    };

    const tick = (now: number) => {
      if (!inViewRef.current) {
        rafId = 0;
        return;
      }
      const dt = Math.min(64, Math.max(4, now - lastTime));
      lastTime = now;
      // Snappy, silky inertial lerp (~0.18 per 60Hz frame) paired with sensor pre-filter for zero-wobble responsiveness
      const diff = targetNormRef.current - currentNormRef.current;
      const absDiff = Math.abs(diff);
      const alpha = 1 - Math.pow(1 - 0.18, dt / 16.6667);
      currentNormRef.current =
        absDiff < 0.0008 ? targetNormRef.current : currentNormRef.current + diff * alpha;

      applyTransform(currentNormRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && inViewRef.current) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };
    startLoopRef.current = startLoop;

    const onOrientation = (ev: DeviceOrientationEvent) => {
      if (!inViewRef.current || ev.gamma === null || typeof ev.gamma !== "number") return;
      // Never fight the user's finger while dragging horizontally
      if (touchStateRef.current.active && touchStateRef.current.lockedAxis === "x") return;

      // Fast low-pass pre-filter strips hand tremor without introducing lag
      const rawGamma = ev.gamma;
      if (filteredGammaRef.current === null) {
        filteredGammaRef.current = rawGamma;
      } else {
        filteredGammaRef.current += (rawGamma - filteredGammaRef.current) * 0.48;
      }
      const gamma = filteredGammaRef.current;

      if (baselineGammaRef.current === null) {
        baselineGammaRef.current = gamma;
      }
      const rawOffset = gamma - baselineGammaRef.current;
      // Adapt slowly if user shifts posture past ±18°
      if (Math.abs(rawOffset) > 18) {
        baselineGammaRef.current += rawOffset * 0.035;
      }
      // Tiny ±0.35° deadzone kills resting tremor; ±7° sweeps the full left-to-right horizon
      const DEADZONE = 0.35;
      const MAX_TILT = 7;
      const signed = gamma - baselineGammaRef.current;
      const mag = Math.abs(signed);
      const activeDeg = mag <= DEADZONE ? 0 : Math.sign(signed) * Math.min(mag - DEADZONE, MAX_TILT - DEADZONE);
      const normDelta = activeDeg / (MAX_TILT - DEADZONE);

      // Automatically mark granted the moment real sensor data flows (handles Android/Chrome without extra tap)
      if (globalGyroState !== "granted") {
        setGlobalGyroState("granted");
      }
      gyroActiveRef.current = true;
      targetNormRef.current = clamp(touchOffsetRef.current + normDelta, -1, 1);
      startLoop();
    };

    // Subtle scroll-linked horizontal pan drift fallback when neither gyroscope nor touch has moved it yet
    const onScrollDrift = () => {
      if (
        !inViewRef.current ||
        gyroActiveRef.current ||
        touchInteractedRef.current ||
        touchStateRef.current.active
      ) {
        return;
      }
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 844;
      const progress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      targetNormRef.current = (progress - 0.5) * 0.9;
      startLoop();
    };

    const checkRectInView = () => {
      const r = container.getBoundingClientRect();
      const vh = window.innerHeight || 844;
      return r.bottom > 0 && r.top < vh && r.height > 0;
    };

    const setVisibleState = (visible: boolean) => {
      if (visible === inViewRef.current && (visible ? rafId !== 0 : rafId === 0)) return;
      inViewRef.current = visible;
      if (visible) {
        // Always attach deviceorientation so non-iOS browsers work immediately and iOS starts the instant permission is granted
        window.addEventListener("deviceorientation", onOrientation, { passive: true });
        window.addEventListener("scroll", onScrollDrift, { passive: true });
        onScrollDrift();
        startLoop();
      } else {
        baselineGammaRef.current = null;
        filteredGammaRef.current = null;
        window.removeEventListener("deviceorientation", onOrientation);
        window.removeEventListener("scroll", onScrollDrift);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setVisibleState(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.01 }
    );

    observer.observe(container);
    // Immediate synchronous check in case element is already in view
    if (checkRectInView()) {
      setVisibleState(true);
    }
    return () => {
      inViewRef.current = false;
      observer.disconnect();
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("scroll", onScrollDrift);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isMobilePortrait, isReducedMotion, gyroState, safeOverscan]);

  // Touch-drag horizontal pan (works seamlessly alongside live tilt without blocking vertical scroll)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isMobilePortrait || isReducedMotion || e.touches.length !== 1) return;
    const t = e.touches[0];
    touchStateRef.current = {
      active: true,
      lockedAxis: "none",
      startX: t.clientX,
      startY: t.clientY,
      startNorm: currentNormRef.current,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const st = touchStateRef.current;
    if (!st.active || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - st.startX;
    const dy = t.clientY - st.startY;
    if (st.lockedAxis === "none" && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      st.lockedAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (st.lockedAxis === "x") {
      touchInteractedRef.current = true;
      const cw = containerRef.current?.clientWidth || 390;
      const nextNorm = clamp(st.startNorm - dx / (cw * 0.55), -1, 1);
      targetNormRef.current = nextNorm;
      touchOffsetRef.current = nextNorm;
      baselineGammaRef.current = null;
      startLoopRef.current?.();
    }
  };

  const handleTouchEnd = () => {
    if (touchStateRef.current.lockedAxis === "x") {
      touchOffsetRef.current = targetNormRef.current;
      baselineGammaRef.current = null;
    }
    touchStateRef.current.active = false;
    touchStateRef.current.lockedAxis = "none";
  };

  const showIosBadge = isMobilePortrait && !isReducedMotion && gyroState === "needs-ios-prompt";

  return (
    <div
      ref={containerRef}
      data-tilt-pan="true"
      onTouchStart={disableTouchPan ? undefined : handleTouchStart}
      onTouchMove={disableTouchPan ? undefined : handleTouchMove}
      onTouchEnd={disableTouchPan ? undefined : handleTouchEnd}
      onTouchCancel={disableTouchPan ? undefined : handleTouchEnd}
      className={`relative overflow-hidden select-none ${disableTouchPan ? "" : "touch-pan-y"} ${className}`}
    >
      {isMobilePortrait && !isReducedMotion ? (
        <div
          ref={trackRef}
          data-tilt-track="true"
          className="absolute inset-y-0 will-change-transform"
          style={{
            width: `${(safeOverscan * 100).toFixed(1)}%`,
            left: `${(-((safeOverscan - 1) * 50)).toFixed(2)}%`,
            transform: "translate3d(0px, 0, 0)",
          }}
        >
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            draggable={false}
            onLoad={(e) => {
              const im = e.currentTarget;
              if (im.naturalWidth > 0 && im.naturalHeight > 0) {
                naturalRatioRef.current = im.naturalWidth / im.naturalHeight;
              }
            }}
            className={`h-full w-full object-cover object-center ${imgClassName}`}
          />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          draggable={false}
          className={`h-full w-full object-cover object-center ${imgClassName}`}
        />
      )}

      {children && (
        <div
          ref={overlayRef}
          className="pointer-events-none relative z-20 flex h-full w-full items-center justify-center will-change-transform"
          style={{ transform: "translate3d(0px, 0, 0)" }}
        >
          {children}
        </div>
      )}

      {/* Minimal 1px architectural hairline pan-position indicator (mobile portrait only) */}
      {isMobilePortrait && !isReducedMotion && !hideIndicator && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 flex items-center justify-center"
        >
          <div className="relative h-[1px] w-[72px] bg-white/30 overflow-visible">
            <div
              ref={thumbRef}
              className="absolute left-1/2 top-1/2 -ml-3 -mt-[1px] h-[2px] w-[24px] bg-[#dec28e] will-change-transform"
              style={{ transform: "translate3d(0px, 0, 0)" }}
            />
          </div>
        </div>
      )}

      {/* iOS Safari Permission Pill Badge */}
      {showIosBadge && (
        <button
          type="button"
          onClick={() => void requestGlobalGyroPermission()}
          className={
            badgePosition === "top-left"
              ? "absolute left-3.5 top-3.5 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#dec28e]/80 bg-[#090a0c]/75 px-3 py-1.5 text-[9px] uppercase tracking-[0.18em] text-[#f3efe6] shadow-md backdrop-blur-md transition-colors hover:bg-[#c9a96e] hover:text-[#090a0c]"
              : "absolute bottom-7 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 rounded-full border border-[#dec28e] bg-[#090a0c]/85 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-[#f3efe6] shadow-lg backdrop-blur-md transition-colors hover:bg-[#c9a96e] hover:text-[#090a0c]"
          }
        >
          <svg
            width="14"
            height="10"
            viewBox="0 0 14 10"
            fill="none"
            aria-hidden="true"
            className="text-[#dec28e]"
          >
            <path
              d="M1 7.5C3 3.5 11 3.5 13 7.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="7" cy="4.2" r="1.2" fill="currentColor" />
          </svg>
          <span>Tap to Enable Tilt</span>
        </button>
      )}
    </div>
  );
}
