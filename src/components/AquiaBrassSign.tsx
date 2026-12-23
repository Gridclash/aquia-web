"use client";

import { useEffect, useRef } from "react";

interface AquiaBrassSignProps {
  variant?: "hero" | "plaque";
  className?: string;
}

/**
 * Physically inspired 3D mirror-polished Champagne Gold AQUIA sign.
 *
 * Features:
 * - Dynamic incidence-angle rotation + dark-beside-bright chrome reflection contrast
 * - Razor-sharp knife-edge champagne specular flash masked strictly to letterfaces
 * - Subtle bevel catch-light flares that bloom only when the specular beam crosses them
 * - 3D perspective tilt + opposing warm 2900K LED standoff halo parallax
 * - Responds to phone tilt (deviceorientation), scroll, desktop pointer, and ambient sun drift
 */
export function AquiaBrassSign({ variant = "hero", className = "" }: AquiaBrassSignProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const signRef = useRef<HTMLDivElement | null>(null);
  const chromeContrastRef = useRef<HTMLDivElement | null>(null);
  const glintKnifeRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const sparkle1Ref = useRef<HTMLDivElement | null>(null);
  const sparkle2Ref = useRef<HTMLDivElement | null>(null);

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
      baseGamma += (ev.gamma - baseGamma) * 0.01;
      baseBeta += (ev.beta - baseBeta) * 0.01;
      const dg = ev.gamma - baseGamma;
      const db = ev.beta - baseBeta;
      targetX = Math.max(-1, Math.min(1, dg / 8.5));
      targetY = Math.max(-1, Math.min(1, db / 10));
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
      const y = window.scrollY;
      scrollBias = Math.sin(y * 0.009) * 0.85;
      lastInputTime = performance.now();
      hasInput = true;
    };

    const tick = (now: number) => {
      let tx = targetX;
      let ty = targetY;
      if (!hasInput || now - lastInputTime > 2800) {
        const t = now * 0.0008;
        tx = Math.sin(t) * 0.78;
        ty = Math.cos(t * 0.72) * 0.36;
      } else {
        tx = Math.max(-1, Math.min(1, targetX + scrollBias * 0.55));
      }

      curX += (tx - curX) * 0.17;
      curY += (ty - curY) * 0.17;

      // 1. 3D perspective tilt of the physical raised sign
      if (signRef.current) {
        const rotY = curX * (variant === "hero" ? 8.0 : 6.5);
        const rotX = -curY * (variant === "hero" ? 4.8 : 4.0);
        signRef.current.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      // 2. Dynamic rotating mirror-chrome contrast band (dark reflection right beside bright flash)
      const angle = 114 + curX * 18;
      const beamCenter = 50 + curX * 44; // sweeps from 6% to 94% across the sign width!
      if (chromeContrastRef.current) {
        const d1 = (beamCenter - 16).toFixed(1);
        const d2 = (beamCenter - 6).toFixed(1);
        const hi = beamCenter.toFixed(1);
        const d3 = (beamCenter + 7).toFixed(1);
        const d4 = (beamCenter + 20).toFixed(1);
        chromeContrastRef.current.style.backgroundImage = `linear-gradient(${angle.toFixed(1)}deg, rgba(128,128,128,0) ${d1}%, rgba(36,28,14,0.62) ${d2}%, rgba(254,246,222,0.96) ${hi}%, rgba(44,35,18,0.56) ${d3}%, rgba(128,128,128,0) ${d4}%)`;
      }

      // 3. Razor-sharp champagne-ivory specular knife flash
      if (glintKnifeRef.current) {
        const k1 = (beamCenter - 5).toFixed(1);
        const k2 = (beamCenter - 1.2).toFixed(1);
        const k3 = (beamCenter + 1.2).toFixed(1);
        const k4 = (beamCenter + 5.5).toFixed(1);
        glintKnifeRef.current.style.backgroundImage = `linear-gradient(${(angle + 4).toFixed(1)}deg, transparent ${k1}%, rgba(248,232,190,0.78) ${k2}%, rgba(255,250,236,1) ${k3}%, transparent ${k4}%)`;
        const speedBoost = Math.min(0.28, Math.abs(tx - curX) * 1.4);
        glintKnifeRef.current.style.opacity = (0.72 + speedBoost).toFixed(2);
      }

      // 4. Subtle diamond-cut bevel catch-light flares (bloom briefly when beam crosses A & Q bevels)
      if (sparkle1Ref.current) {
        // Upper bevel of 'A' around ~16% across
        const prox1 = Math.exp(-(((beamCenter - 22) / 11) ** 2));
        sparkle1Ref.current.style.opacity = (prox1 * 0.88).toFixed(2);
        sparkle1Ref.current.style.transform = `scale(${(0.55 + prox1 * 0.7).toFixed(2)}) rotate(${(curX * 32).toFixed(1)}deg)`;
      }
      if (sparkle2Ref.current) {
        // Sweeping curve of 'Q' / 'U' around ~62% across
        const prox2 = Math.exp(-(((beamCenter - 66) / 12) ** 2));
        sparkle2Ref.current.style.opacity = (prox2 * 0.82).toFixed(2);
        sparkle2Ref.current.style.transform = `scale(${(0.5 + prox2 * 0.68).toFixed(2)}) rotate(${(-curX * 28).toFixed(1)}deg)`;
      }

      // 5. Opposing 3D standoff parallax on the warm LED backlight halo
      if (haloRef.current) {
        const hx = -curX * 6.5;
        const hy = -curY * 4.0;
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

  const requestIosGyro = () => {
    const doe = typeof window !== "undefined" ? (window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }) : null;
    if (doe && typeof doe.requestPermission === "function") {
      doe.requestPermission().catch(() => {});
    }
  };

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
      onClick={requestIosGyro}
      className="relative inline-block will-change-transform"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Warm 2800K Champagne-Gold LED Standoff Backlight Halo */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 blur-xl opacity-60 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 50% 48%, rgba(248, 224, 162, 0.56) 0%, rgba(210, 178, 108, 0.16) 58%, transparent 80%)",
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

      {/* Layer 1: Moving Dark-Beside-Bright Mirror Chrome Contrast Sweep */}
      <div
        ref={chromeContrastRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-hard-light will-change-[background-image]"
        style={{
          ...maskStyles,
          opacity: 0.78,
        }}
      />

      {/* Layer 2: Razor-Sharp Specular Liquid-White Knife Flash */}
      <div
        ref={glintKnifeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-screen will-change-[background-image,opacity]"
        style={{
          ...maskStyles,
          opacity: 0.78,
        }}
      />

      {/* Layer 3: Subtle Bevel Catch-Light Sparkles (bloom only when specular beam crosses edge) */}
      <div
        ref={sparkle1Ref}
        aria-hidden="true"
        className="pointer-events-none absolute left-[14.5%] top-[13%] h-5 w-5 sm:h-6 sm:w-6 opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,250,0.98) 0%, rgba(252,238,196,0.55) 22%, transparent 62%), linear-gradient(90deg, transparent 46%, rgba(255,255,250,0.92) 50%, transparent 54%), linear-gradient(0deg, transparent 46%, rgba(255,255,250,0.92) 50%, transparent 54%)",
        }}
      />
      <div
        ref={sparkle2Ref}
        aria-hidden="true"
        className="pointer-events-none absolute left-[65%] top-[14%] h-4 w-4 sm:h-5 sm:w-5 opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,250,0.96) 0%, rgba(252,238,196,0.5) 22%, transparent 62%), linear-gradient(90deg, transparent 46%, rgba(255,255,250,0.9) 50%, transparent 54%), linear-gradient(0deg, transparent 46%, rgba(255,255,250,0.9) 50%, transparent 54%)",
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
