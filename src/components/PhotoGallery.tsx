"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import photosData from "@/data/photos.json";

type Photo = {
  index: number;
  category: string;
  label: string;
  url: string;
};

const RAW_PHOTOS = photosData.photos as Photo[];
// Lead the gallery with our 5 newest architectural showstoppers while keeping photos.json indices intact
const ALL_PHOTOS: Photo[] = [
  ...RAW_PHOTOS.filter((p) => p.url.startsWith("/photos/")),
  ...RAW_PHOTOS.filter((p) => !p.url.startsWith("/photos/")),
];
const TABS = [
  "All",
  "Pool & Oceanfront",
  "Suites",
  "Dining & Rooftop",
  "Spa, Cinema & Play",
] as const;

function matchesTab(p: Photo, tab: (typeof TABS)[number]) {
  if (tab === "All") return true;
  if (tab === "Pool & Oceanfront")
    return ["Hero / Pool", "Pool Deck", "Oceanfront Balcony", "Oceanfront Terrace", "Outdoor Living"].includes(p.category);
  if (tab === "Suites") return p.category === "Suites";
  if (tab === "Dining & Rooftop")
    return ["Dining", "Rooftop Dining", "Hero / Rooftop Dining", "Kitchen & Dining", "Rooftop", "Living Spaces"].includes(
      p.category
    );
  return ["Wellness & Spa", "Cinema", "Entertainment"].includes(p.category);
}

export default function PhotoGallery() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visible = ALL_PHOTOS.filter((p) => matchesTab(p, tab));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${
              tab === t
                ? "bg-champagne-400 text-obsidian-950 font-semibold"
                : "border border-white/15 text-ivory/70 hover:border-champagne-400/50 hover:text-ivory"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, idx) => (
          <button
            key={p.index}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-obsidian-900 text-left focus:outline-none focus:ring-2 focus:ring-champagne-400"
          >
            <img
              src={p.url}
              alt={p.label}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/92 via-[#07080a]/30 to-transparent opacity-90 group-hover:opacity-100 transition" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-champagne-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                {p.category}
              </p>
              <p className="font-serif text-lg text-ivory drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">{p.label}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxIdx !== null && visible[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/95 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightboxIdx(null)}
            className="absolute right-6 top-6 rounded-full border border-white/20 bg-obsidian-900 p-2.5 text-ivory hover:border-champagne-400"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + visible.length) % visible.length);
            }}
            className="absolute left-4 md:left-8 rounded-full border border-white/20 bg-obsidian-900 p-3 text-ivory hover:border-champagne-400"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div
            className="max-w-5xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visible[lightboxIdx].url}
              alt={visible[lightboxIdx].label}
              className="max-h-[80vh] w-full rounded-xl object-contain"
            />
            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-champagne-400 mr-3">
                  {visible[lightboxIdx].category}
                </span>
                <span className="font-serif text-xl text-ivory">
                  {visible[lightboxIdx].label}
                </span>
              </div>
              <span className="text-xs text-ivory/60">
                {lightboxIdx + 1} / {visible.length}
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % visible.length);
            }}
            className="absolute right-4 md:right-8 rounded-full border border-white/20 bg-obsidian-900 p-3 text-ivory hover:border-champagne-400"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
