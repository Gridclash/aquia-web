"use client";

import { useEffect, useRef } from "react";

interface AquiaBrassSignProps {
  variant?: "hero" | "plaque";
  className?: string;
}

/**
 * Interactive 3D mirror-polished Champagne Gold AQUIA sign matching the physical
 * backlit metal & Roman travertine sign in Anguilla.
 *
 * Sweeps dual-axis liquid-metal specular glints + 3D standoff parallax in real time
 * with phone tilt (deviceorientation), scrolling, and desktop pointer movement.
 */
export function AquiaBrassSign({ variant = "hero", className = "" }: AquiaBrassSignProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const signRef = useRef<HTMLDivElement | null>(null);
  const glintPrimaryRef = useRef<HTMLDivElement | null>(null);
  const glintSecondaryRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let targetX = 0; // -1 .. +1
    let targetY = 0; // -1 .. +1
    let curX = 0;
    let curY = 0;
    let scrollBias = 0;
    let hasInput = false;
    let lastInputTime = 0;
    let baseGamma: number | null = null;
    let baseBeta: number | null = null;
    let rafId = 0;

    const onOrientation = (ev: DeviceOrientationEvent) => {
      if (typeof ev.gamma !== "number" || typeof ev.beta !== "number") return;
      if (baseGamma === null) baseGamma = ev.gamma;
      if (baseBeta === null) baseBeta = ev.beta;
      baseGamma += (ev.gamma - baseGamma) * 0.012;
      baseBeta += (ev.beta - baseBeta) * 0.012;
      const dg = ev.gamma - baseGamma;
      const db = ev.beta - baseBeta;
      // High sensitivity: even a subtle ±9° wrist tilt sweeps full liquid-metal glint
      targetX = Math.max(-1, Math.min(1, dg / 9.5));
      targetY = Math.max(-1, Math.min(1, db / 11));
      hasInput = true;
      lastInputTime = performance.now();
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (ev.pointerType === "touch") return;
      const nx = (ev.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (ev.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx * 1.15));
      targetY = Math.max(-1, Math.min(1, ny * 1.15));
      hasInput = true;
      lastInputTime = performance.now();
    };

    const onScroll = () => {
      // Sweeps metallic reflection smoothly as you scroll past the hero or plaque
      const y = window.scrollY;
      scrollBias = Math.sin(y * 0.0085) * 0.72;
      lastInputTime = performance.now();
      hasInput = true;
    };

    const tick = (now: number) => {
      // Gentle ambient Caribbean sun glint when completely still
      let tx = targetX;
      let ty = targetY;
      if (!hasInput || now - lastInputTime > 2600) {
        const t = now * 0.00075;
        tx = Math.sin(t) * 0.72;
        ty = Math.cos(t * 0.85) * 0.35;
      } else {
        tx = Math.max(-1, Math.min(1, targetX + scrollBias * 0.55));
      }

      // Snappy liquid-metal response
      curX += (tx - curX) * 0.16;
      curY += (ty - curY) * 0.16;

      if (signRef.current) {
        const rotY = curX * (variant === "hero" ? 7.5 : 6.0);
        const rotX = -curY * (variant === "hero" ? 4.5 : 3.8);
        signRef.current.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (glintPrimaryRef.current) {
        // Primary razor-sharp knife-edge mirror-champagne specular sweep
        const posX = 50 + curX * 82;
        const posY = 50 + curY * 38;
        glintPrimaryRef.current.style.backgroundPosition = `${posX.toFixed(1)}% ${posY.toFixed(1)}%`;
        const intensity = 0.72 + Math.min(0.28, Math.abs(curX) * 0.35);
        glintPrimaryRef.current.style.opacity = intensity.toFixed(2);
      }

      if (glintSecondaryRef.current) {
        // Counter-moving cool-champagne sky/horizon chrome reflection for true 3D metallic depth
        const posX2 = 50 - curX * 64;
        const posY2 = 50 + curY * 54;
        glintSecondaryRef.current.style.backgroundPosition = `${posX2.toFixed(1)}% ${posY2.toFixed(1)}%`;
      }

      if (haloRef.current) {
        // 3D standoff backlight parallax
        const hx = -curX * 5.5;
        const hy = -curY * 3.5;
        haloRef.current.style.transform = `translate3d(${hx.toFixed(2)}px, ${hy.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [variant]);

  const logoSrc =
    variant === "plaque" ? "/brand/aquia-logo-gold-lightbg.png" : "/brand/aquia-logo-gold.png";
  const maskSrc =
    variant === "plaque" ? "/brand/aquia-logo-light-mask.png" : "/brand/aquia-logo-mask.png";

  const maskStyles: React.CSSProperties = {
    WebkitMaskImage: `url(${maskSrc})`,
    maskImage: `url(${maskSrc})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  };

  const signContent = (
    <div
      ref={signRef}
      className="relative inline-block will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Subtle 3D Standoff Warm Champagne-Ivory LED Backlight Halo */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 blur-xl opacity-55 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 50% 48%, rgba(252, 232, 186, 0.56) 0%, rgba(210, 186, 138, 0.16) 58%, transparent 80%)",
        }}
      />

      {/* Base 3D Mirror-Polished Champagne Gold Sign */}
      <img
        src={logoSrc}
        alt="AQUIA Ocean Villa & Spa"
        draggable={false}
        className={
          variant === "hero"
            ? "block h-32 sm:h-40 md:h-44 w-auto max-w-[86vw] object-contain drop-shadow-[0_14px_38px_rgba(0,0,0,0.82)] select-none"
            : "block h-16 sm:h-20 md:h-24 w-auto max-w-[80vw] object-contain drop-shadow-[0_6px_14px_rgba(31,26,18,0.3)] select-none"
        }
      />

      {/* Layer 1: Razor-Sharp Primary Mirror-Champagne Specular Glint */}
      <div
        ref={glintPrimaryRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-screen will-change-[background-position,opacity]"
        style={{
          ...maskStyles,
          backgroundImage:
            "linear-gradient(114deg, transparent 26%, rgba(246,236,210,0.22) 41%, rgba(255,253,246,0.95) 48%, rgba(255,255,255,1) 50%, rgba(246,236,210,0.38) 54%, transparent 66%)",
          backgroundSize: "260% 260%",
          backgroundPosition: "50% 50%",
          opacity: 0.78,
        }}
      />

      {/* Layer 2: Counter-Moving Chrome-Champagne Secondary Reflection Band */}
      <div
        ref={glintSecondaryRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-overlay will-change-[background-position]"
        style={{
          ...maskStyles,
          backgroundImage:
            "linear-gradient(164deg, rgba(255,252,242,0.55) 18%, rgba(40,34,24,0.45) 46%, rgba(255,250,236,0.75) 56%, rgba(226,210,174,0.2) 78%)",
          backgroundSize: "220% 220%",
          backgroundPosition: "50% 50%",
          opacity: 0.72,
        }}
      />
    </div>
  );

  if (variant === "plaque") {
    return (
      <div ref={wrapRef} className={`inline-block ${className}`}>
        <div className="aq-travertine-plaque relative overflow-hidden rounded-md px-10 py-6 sm:px-16 sm:py-8">
          {signContent}
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={`inline-block ${className}`}>
      {signContent}
    </div>
  );
}
