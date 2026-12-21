"use client";

import { useState } from "react";

const SCENES = [
  {
    id: "morning",
    label: "Morning",
    detail: "Sheers open to the Caribbean · 72°F whisper climate · Complimentary breakfast ready · Coastal acoustic Sonos.",
  },
  {
    id: "sunset",
    label: "Sunset",
    detail: "Warm 2700K architectural wash · Rooftop bar & infinity pool Sonos grouped · Craft cocktails via one-tap room service.",
  },
  {
    id: "cinema",
    label: "Cinema",
    detail: "Pavilion blackout shades down · Private theatre surround engaged · Main Residence suites acoustically isolated.",
  },
  {
    id: "night",
    label: "Sleep",
    detail: "All suites blackout & privacy locked · 67°F silent airflow · Amber floor path lighting · Morning espresso scheduled.",
  },
];

export default function SmartEstateShowcase() {
  const [active, setActive] = useState("sunset");
  const current = SCENES.find((s) => s.id === active) || SCENES[0];

  return (
    <section id="smart-estate" className="border-t aq-border py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] aq-accent">
              Effortless Smart Living
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl aq-ink font-normal leading-tight">
              Every Room, One Touch.
            </h2>
            <p className="text-sm sm:text-base aq-muted leading-relaxed">
              Every bedroom and pavilion features a dedicated portrait control tablet for lighting, climate, motorized shades, 14 Sonos acoustic zones, and one-tap concierge room service — backed by Japanese smart toilets, seamless backup power, and estate fiber Wi-Fi.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t aq-border">
              <div>
                <p className="font-serif text-2xl sm:text-3xl aq-accent">14</p>
                <p className="text-xs aq-muted mt-1">Sonos Audio Zones</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl aq-accent">100%</p>
                <p className="text-xs aq-muted mt-1">Backup Power</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl aq-accent">1-Tap</p>
                <p className="text-xs aq-muted mt-1">Room Service</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border aq-border aq-elevated p-7 sm:p-10 space-y-6">
              <div className="flex items-center justify-between">
                <img
                  src="/brand/aquia-wordmark-gold.png"
                  alt="AQUIA"
                  className="h-6 w-auto object-contain"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] aq-muted">
                  In-Room Suite Tablet
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SCENES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(s.id)}
                    className={`rounded-full border py-2.5 px-3 text-xs uppercase tracking-[0.14em] transition ${
                      active === s.id
                        ? "border-[#C9A96E] bg-[#C9A96E] text-[#090A0C] font-semibold"
                        : "aq-border aq-muted hover:border-[#C9A96E]/60"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <p className="text-sm sm:text-base aq-ink/90 leading-relaxed min-h-[60px]">
                {current.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
