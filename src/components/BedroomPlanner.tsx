"use client";

import { useEffect, useState } from "react";

interface BedroomSpec {
  id: string;
  name: string;
  bed: string;
  floor: string;
  access: string;
}

const BEDROOMS: BedroomSpec[] = [
  {
    id: "primary",
    name: "Primary Oceanfront Sanctuary",
    bed: "Super-King · Double-Bathtub En-Suite",
    floor: "Main Residence · Level 3",
    access: "Panoramic terrace · Private lounge",
  },
  {
    id: "stone",
    name: "Stone-Bathtub Ocean Suite",
    bed: "Super-King · Sculptural Soaking Tub",
    floor: "Main Residence · Level 3",
    access: "Elevated sea view · Quiet wing",
  },
  {
    id: "balcony",
    name: "Private Balcony Sea Suite",
    bed: "Super-King · Rain Shower En-Suite",
    floor: "Main Residence · Level 3",
    access: "Private sea balcony · Blackout shades",
  },
  {
    id: "poolwalk",
    name: "Pool Deck Walk-Out Suite",
    bed: "Super-King · Step-Free Terrace Access",
    floor: "Main Residence · Level 2 (Pool Level)",
    access: "Direct walk-out to heated infinity pool",
  },
  {
    id: "upper",
    name: "Upper Residence King Suite",
    bed: "Super-King · Walk-In Dressing Room",
    floor: "Main Residence · Level 2",
    access: "Steps to main living & ocean-view guest kitchen",
  },
  {
    id: "coastal",
    name: "Coastal Retreat King Suite",
    bed: "Super-King · En-Suite Bath",
    floor: "Wellness Pavilion · Level 2",
    access: "Quiet second building · Above spa & cinema",
  },
  {
    id: "single",
    name: "Private Single Bedroom",
    bed: "Dedicated Single Bed · Private Room",
    floor: "Main Residence · Level 1",
    access: "Ideal for solo guest, teen, or assistant",
  },
];

export default function BedroomPlanner() {
  const [open, setOpen] = useState(false);
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("rooms");
    if (!raw) return;
    try {
      const parsed: Record<string, string> = {};
      raw.split(",").forEach((pair) => {
        const [k, v] = pair.split(":");
        if (k && v) parsed[k] = decodeURIComponent(v).slice(0, 28);
      });
      if (Object.keys(parsed).length > 0) {
        setAssignments(parsed);
        setOpen(true);
      }
    } catch {
      // Ignore malformed query
    }
  }, []);

  const assignedCount = Object.values(assignments).filter((v) => v.trim().length > 0).length;

  const copyPlanLink = async () => {
    if (typeof window === "undefined") return;
    const encoded = Object.entries(assignments)
      .filter(([, v]) => v.trim().length > 0)
      .map(([k, v]) => `${k}:${encodeURIComponent(v.trim())}`)
      .join(",");
    const url = new URL(window.location.href);
    if (encoded) url.searchParams.set("rooms", encoded);
    else url.searchParams.delete("rooms");
    url.hash = "suites";
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border aq-border aq-elevated px-6 py-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
            Group Planning · 7 Bedrooms (Sleeps 13)
          </p>
          <p className="mt-1 text-sm aq-muted">
            Assign initials or guest names by floor and share the room plan with your group or advisor.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="shrink-0 rounded-full border border-[#C9A96E]/60 px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] aq-accent transition hover:bg-[#C9A96E] hover:text-[#090A0C]"
        >
          {open ? "Hide Room Planner" : assignedCount > 0 ? `Edit Room Plan (${assignedCount}/7)` : "Plan the Bedrooms"}
        </button>
      </div>

      {open && (
        <div className="mt-4 rounded-2xl border aq-border aq-elevated p-5 sm:p-7 space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {BEDROOMS.map((room, idx) => (
              <div
                key={room.id}
                className="flex flex-col justify-between gap-2.5 rounded-xl border aq-border p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] aq-accent">
                      0{idx + 1} · {room.floor}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-lg aq-ink">{room.name}</p>
                  <p className="text-xs aq-muted">
                    {room.bed} · {room.access}
                  </p>
                </div>
                <input
                  type="text"
                  maxLength={28}
                  value={assignments[room.id] || ""}
                  onChange={(e) =>
                    setAssignments((prev) => ({ ...prev, [room.id]: e.target.value }))
                  }
                  placeholder="Guest names or initials (e.g. J & M)"
                  className="w-full rounded-lg border aq-border bg-transparent px-3 py-2 text-xs aq-ink placeholder:opacity-50 focus:border-[#C9A96E] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t aq-border pt-4">
            <p className="text-xs aq-muted">
              {assignedCount} of 7 bedrooms assigned · saved only in your shareable link
            </p>
            <div className="flex items-center gap-3">
              {assignedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setAssignments({})}
                  className="text-xs uppercase tracking-[0.16em] aq-muted hover:aq-ink"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => void copyPlanLink()}
                className="rounded-full bg-[#C9A96E] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#090A0C] transition hover:opacity-90"
              >
                {copied ? "Room Plan Link Copied" : "Copy Shareable Room Plan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
