"use client";

import { useEffect, useRef } from "react";

interface AquiaBrassSignProps {
  variant?: "hero" | "plaque";
  className?: string;
}

/**
 * Interactive 3D mirror-polished brass AQUIA sign matching the physical
 * backlit brass & Roman travertine sign in Anguilla.
 *
 * Sweeps a real masked specular glint + subtle 3D standoff parallax in
 * response to phone tilt (deviceorientation) or desktop pointer movement,
 * with a whisper-subtle ambient sunlight shimmer when stationary.
 */
export function AquiaBrassSign({ variant = "hero", className = "" }: AquiaBrassSignProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const signRef = useRef<HTMLDivElement | null>(null);
  const glintRef = useRef<HTMLDivElement | null>(null);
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
    let hasInput = false;
    let lastInputTime = 0;
    let baseGamma: number | null = null;
    let baseBeta: number | null = null;
    let rafId = 0;

    const onOrientation = (ev: DeviceOrientationEvent) => {
      if (typeof ev.gamma !== "number" || typeof ev.beta !== "number") return;
      if (baseGamma === null) baseGamma = ev.gamma;
      if (baseBeta === null) baseBeta = ev.beta;
      // Smoothly recenter neutral hold angle very slowly so normal hand drift stays centered
      baseGamma += (ev.gamma - baseGamma) * 0.008;
      baseBeta += (ev.beta - baseBeta) * 0.008;
      const dg = ev.gamma - baseGamma;
      const db = ev.beta - baseBeta;
      targetX = Math.max(-1, Math.min(1, dg / 18));
      targetY = Math.max(-1, Math.min(1, db / 18));
      hasInput = true;
      lastInputTime = performance.now();
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (ev.pointerType === "touch") return;
      const nx = (ev.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (ev.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      hasInput = true;
      lastInputTime = performance.now();
    };

    const tick = (now: number) => {
      // Gentle ambient sunlight drift when idle (>3.5s since last tilt/pointer input)
      if (!hasInput || now - lastInputTime > 3500) {
        const t = now * 0.00055;
        targetX = Math.sin(t) * 0.55;
        targetY = Math.cos(t * 0.7) * 0.25;
      }

      curX += (targetX - curX) * 0.09;
      curY += (targetY - curY) * 0.09;

      if (signRef.current) {
        const rotY = curX * (variant === "hero" ? 5.5 : 4.2);
        const rotX = -curY * (variant === "hero" ? 3.5 : 2.8);
        signRef.current.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (glintRef.current) {
        // Sweep the mirror-brass specular reflection smoothly across the masked letterfaces
        const posX = 50 + curX * 68;
        const posY = 50 + curY * 28;
        glintRef.current.style.backgroundPosition = `${posX.toFixed(1)}% ${posY.toFixed(1)}%`;
        const intensity = 0.58 + Math.min(0.32, Math.abs(curX) * 0.32);
        glintRef.current.style.opacity = intensity.toFixed(2);
      }

      if (haloRef.current) {
        // Subtle 3D standoff parallax on the warm 2700K LED backlight behind the raised letters
        const hx = -curX * 4;
        const hy = -curY * 2.5;
        haloRef.current.style.transform = `translate3d(${hx.toFixed(2)}px, ${hy.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [variant]);

  const logoSrc =
    variant === "plaque" ? "/brand/aquia-logo-gold-lightbg.png" : "/brand/aquia-logo-gold.png";
  const maskSrc =
    variant === "plaque" ? "/brand/aquia-logo-light-mask.png" : "/brand/aquia-logo-mask.png";

  const signContent = (
    <div
      ref={signRef}
      className="relative inline-block will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Subtle 3D Standoff Warm 2700K LED Backlight Halo */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 blur-xl opacity-55 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 50% 48%, rgba(255, 206, 108, 0.55) 0%, rgba(212, 162, 66, 0.16) 58%, transparent 80%)",
        }}
      />

      {/* Base 3D Mirror-Polished Brass Sign */}
      <img
        src={logoSrc}
        alt="AQUIA Ocean Villa & Spa"
        draggable={false}
        className={
          variant === "hero"
            ? "block h-32 sm:h-40 md:h-44 w-auto max-w-[86vw] object-contain drop-shadow-[0_14px_38px_rgba(0,0,0,0.82)] select-none"
            : "block h-16 sm:h-20 md:h-24 w-auto max-w-[80vw] object-contain drop-shadow-[0_6px_14px_rgba(31,26,18,0.28)] select-none"
        }
      />

      {/* Live Tilt/Pointer Specular Mirror-Gold Glint Masked Exactly to Letterfaces */}
      <div
        ref={glintRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-screen will-change-[background-position,opacity]"
        style={{
          WebkitMaskImage: `url(${maskSrc})`,
          maskImage: `url(${maskSrc})`,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          backgroundImage:
            "linear-gradient(112deg, transparent 22%, rgba(255,232,162,0.18) 38%, rgba(255,252,232,0.88) 47%, rgba(255,255,245,0.98) 50%, rgba(255,228,148,0.32) 56%, transparent 72%)",
          backgroundSize: "240% 240%",
          backgroundPosition: "50% 50%",
          opacity: 0.65,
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
