"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SITE } from "@/config/site";

const TRANSFER_OPTIONS = [
  { id: "axa_fbo", label: "Private Jet — AXA (Clayton J. Lloyd FBO VIP Meet & Greet)", est: 450, detail: "Tarmac/FBO greeting + private SUV convoy to West End (15 min)" },
  { id: "sxm_calypso", label: "SXM → AXA VIP Sea Shuttle — Calypso Charters", est: 1350, detail: "Private boat from Simpson Bay to Blowing Point + luggage handling" },
  { id: "sxm_funtime", label: "SXM → AXA VIP Sea Shuttle — Funtime Charters", est: 1350, detail: "Fast luxury powerboat crossing + Anguilla immigration escort" },
  { id: "sxm_gb", label: "SXM → AXA VIP Sea Shuttle — GB Express", est: 1200, detail: "Direct SXM–Blowing Point transfer + private estate SUVs" },
];

const DINING_VENUES = [
  { id: "gazebo", name: "14-Seat Oceanfront Gazebo", desc: "Flagship sunset welcome & celebration dining directly above the Caribbean Sea" },
  { id: "rooftop", name: "Rooftop Dining Table (4 Floors Up)", desc: "6-seat panoramic 360° horizon sunset table" },
  { id: "outdoor_living", name: "Outdoor Living Room Dining Table", desc: "Breezy poolside lunch & evening al fresco table" },
  { id: "kitchen_bar", name: "Ocean-View Guest Kitchen & Bar", desc: "Guest-ready oceanfront kitchen & morning espresso bar (backed by separate back-of-house commercial chef's kitchen)" },
];

const CHEF_OPTIONS = [
  { id: "breakfast_incl", label: "Complimentary Daily Continental Breakfast (Included in Stay)", est: 0 },
  { id: "welcome_dinner", label: "Private Chef Welcome Dinner in 14-Seat Gazebo", est: 1450 },
  { id: "multi_dinners", label: "Private Chef Dinners (3 Evenings, Custom Menu)", est: 3900 },
  { id: "full_week_chef", label: "Dedicated Private Chef (Full Stay — Lunch & Dinner)", est: 6800 },
];

const PROVISIONING_TIERS = [
  { id: "champagne_platter", label: "Champagne & Artisanal Arrival Platter", est: 450 },
  { id: "full_bar", label: "Full Villa Bar Stocking (Top-Shelf Spirits & Mixers)", est: 1600 },
  { id: "family_pantry", label: "Family Pantry Essentials & Organic Produce", est: 950 },
  { id: "custom_wine", label: "Sommelier Custom Wine & Champagne Cellar List", est: 2400 },
];

const ADDONS = [
  { id: "spa_massage", label: "In-Villa Private Spa & Massage Sessions (Private Spa Suite)", est: 950 },
  { id: "private_yoga", label: "Private Yoga / Personal Trainer (Gym or 2 Private Pools & Wellness Spa: 1 outdoor heated oceanfront infinity pool + 1 indoor cold spa pool paired with a private sauna Deck)", est: 420 },
  { id: "yacht_charter", label: "Full-Day St. Barth or Anguilla Cays Private Yacht Charter", est: 4500 },
  { id: "restaurants", label: "Priority Restaurant Reservations (Blanchards, Savi Beach Club, Celeste & Leon's at Malliouhana, Sandbar)", est: 0 },
];

export default function ConciergeBuilder() {
  const [bookingRef, setBookingRef] = useState("");
  const [guestName, setGuestName] = useState("");
  const [checkIn, setCheckIn] = useState("2027-02-01");
  const [checkOut, setCheckOut] = useState("2027-02-06");
  const [adults, setAdults] = useState(10);
  const [children, setChildren] = useState(0);
  const [transfer, setTransfer] = useState("sxm_calypso");
  const [flightInfo, setFlightInfo] = useState("");
  const [arrivalTime, setArrivalTime] = useState("15:00");
  const [selectedVenues, setSelectedVenues] = useState<string[]>(["gazebo", "rooftop"]);
  const [chefTier, setChefTier] = useState("welcome_dinner");
  const [provisioning, setProvisioning] = useState<string[]>(["champagne_platter", "full_bar"]);
  const [addons, setAddons] = useState<string[]>(["spa_massage", "restaurants"]);
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleItem = (arr: string[], setter: (v: string[]) => void, id: string) => {
    setter(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
  };

  const totalGuests = Math.min(13, adults + children);

  const summary = useMemo(() => {
    const tObj = TRANSFER_OPTIONS.find((x) => x.id === transfer) ?? TRANSFER_OPTIONS[0];
    const cObj = CHEF_OPTIONS.find((x) => x.id === chefTier) ?? CHEF_OPTIONS[0];
    const pObjs = PROVISIONING_TIERS.filter((x) => provisioning.includes(x.id));
    const aObjs = ADDONS.filter((x) => addons.includes(x.id));
    const vObjs = DINING_VENUES.filter((x) => selectedVenues.includes(x.id));
    const estTotal =
      tObj.est +
      cObj.est +
      pObjs.reduce((s, x) => s + x.est, 0) +
      aObjs.reduce((s, x) => s + x.est, 0);

    const briefLines = [
      `AQUIA ANGUILLA — PRE-ARRIVAL CONCIERGE BRIEF`,
      `Guest: ${guestName || "VIP Guest"} | Ref: ${bookingRef || "Direct Inquiry"}`,
      `Dates: ${checkIn} to ${checkOut} | Party: ${adults} Adults, ${children} Children (${totalGuests}/13 across 6 Super-King suites + 1 private single bedroom)`,
      `Transfer: ${tObj.label}${flightInfo ? ` | Flight: ${flightInfo}` : ""} | ETA: ${arrivalTime}`,
      `Chef Service: ${cObj.label}`,
      `Preferred Dining Venues: ${vObjs.map((v) => v.name).join(", ") || "TBD"}`,
      `Provisioning: ${pObjs.map((p) => p.label).join(", ") || "Standard"}`,
      `Experiences & Dining: ${aObjs.map((a) => a.label).join(", ") || "None selected"}`,
      `Dietary / Special Notes: ${dietaryNotes || "None"}`,
      `Estimated Concierge Curations Total: $${estTotal.toLocaleString()} USD (billed at cost/confirmation)`,
    ];
    return { tObj, cObj, pObjs, aObjs, vObjs, estTotal, briefText: briefLines.join("\n") };
  }, [bookingRef, guestName, checkIn, checkOut, adults, children, totalGuests, transfer, flightInfo, arrivalTime, selectedVenues, chefTier, provisioning, addons, dietaryNotes]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary.briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

  const mailtoHref = `mailto:${SITE.conciergeEmail}?subject=${encodeURIComponent(
    `AQUIA Pre-Arrival Concierge Brief — ${guestName || "VIP Stay"} (${checkIn})`
  )}&body=${encodeURIComponent(summary.briefText)}`;

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F5F1E8] pb-24 print:bg-white print:text-black">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: #fff !important; color: #111 !important; }
          .print-card { border: 1px solid #ccc !important; background: #fff !important; color: #111 !important; break-inside: avoid; }
        }
      `}</style>

      <header className="no-print border-b border-[#D4B475]/25 bg-[#0B0D10]/95 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="font-serif tracking-[0.28em] text-xl text-[#D4B475]">AQUIA</Link>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-[#C9C1B4]">
            <Link href="/" className="hover:text-[#D4B475]">Home</Link>
            <Link href="/welcome" className="hover:text-[#D4B475]">Compendium</Link>
            <Link href="/trade" className="hover:text-[#D4B475]">Brokers</Link>
            <Link href="/concierge" className="text-[#D4B475] font-semibold">Concierge</Link>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-10">
        <div className="border-b border-[#D4B475]/30 pb-6">
          <div className="text-xs uppercase tracking-[0.26em] text-[#D4B475]">Private Estate Concierge &amp; Bespoke Curations</div>
          <h1 className="text-3xl md:text-5xl font-serif mt-2">Pre-Arrival Concierge &amp; Stay Designer</h1>
          <p className="text-sm md:text-base text-[#C9C1B4] mt-2 max-w-3xl print:text-gray-700">
            Curate your private AXA jet arrival or SXM sea shuttle, four oceanfront dining venues, private chef service, villa bar provisioning, in-villa spa, and yacht charters in one structured itinerary.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 items-start">
          {/* Left 2 Columns: Interactive Builder */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Stay & Party */}
            <div className="print-card rounded-2xl bg-[#131720] border border-white/10 p-6">
              <h2 className="font-serif text-2xl text-[#D4B475] mb-4">1. Stay &amp; Party Details (6 Super-King En-Suites + 1 Private Single Bedroom)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Lead Guest Name</span>
                  <input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="e.g., Alexander & Victoria Vance" className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Booking Reference (Optional)</span>
                  <input value={bookingRef} onChange={(e) => setBookingRef(e.target.value)} placeholder="e.g., AQUIA-2027-01" className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Check-In Date</span>
                  <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Check-Out Date</span>
                  <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Adults (Max 13 Total)</span>
                  <input type="number" min={1} max={13} value={adults} onChange={(e) => setAdults(Math.max(1, Math.min(13, Number(e.target.value) || 1)))} className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Children</span>
                  <input type="number" min={0} max={10} value={children} onChange={(e) => setChildren(Math.max(0, Math.min(10, Number(e.target.value) || 0)))} className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
              </div>
            </div>

            {/* 2. VIP Transfers */}
            <div className="print-card rounded-2xl bg-[#131720] border border-white/10 p-6">
              <h2 className="font-serif text-2xl text-[#D4B475] mb-4">2. VIP Arrival &amp; Sea Shuttle Transfers</h2>
              <div className="space-y-2.5">
                {TRANSFER_OPTIONS.map((t) => (
                  <label key={t.id} className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border cursor-pointer ${transfer === t.id ? "border-[#D4B475] bg-[#1A202C]" : "border-white/10 bg-[#0F131A]"}`}>
                    <div className="flex items-start gap-3">
                      <input type="radio" name="transfer" checked={transfer === t.id} onChange={() => setTransfer(t.id)} className="mt-1 accent-[#D4B475]" />
                      <div>
                        <div className="font-medium text-sm text-white">{t.label}</div>
                        <div className="text-xs text-[#A6A095] mt-0.5">{t.detail}</div>
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-[#D4B475] whitespace-nowrap">Est. ${t.est.toLocaleString()}</div>
                  </label>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm">
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Flight / Tail Number</span>
                  <input value={flightInfo} onChange={(e) => setFlightInfo(e.target.value)} placeholder="e.g., AA 1421 to SXM or N777AQ to AXA" className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#A6A095]">Estimated Arrival Time (AST)</span>
                  <input type="time" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
                </label>
              </div>
            </div>

            {/* 3. Four Dining Venues & Private Chef */}
            <div className="print-card rounded-2xl bg-[#131720] border border-white/10 p-6">
              <h2 className="font-serif text-2xl text-[#D4B475] mb-4">3. Four Dining Venues &amp; Private Chef Curations</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {DINING_VENUES.map((v) => {
                  const active = selectedVenues.includes(v.id);
                  return (
                    <button key={v.id} type="button" onClick={() => toggleItem(selectedVenues, setSelectedVenues, v.id)} className={`text-left p-3.5 rounded-xl border transition ${active ? "border-[#D4B475] bg-[#1A202C]" : "border-white/10 bg-[#0F131A]"}`}>
                      <div className="text-sm font-semibold text-white">{active ? "✓ " : ""}{v.name}</div>
                      <div className="text-xs text-[#A6A095] mt-1">{v.desc}</div>
                    </button>
                  );
                })}
              </div>
              <div className="space-y-2">
                {CHEF_OPTIONS.map((c) => (
                  <label key={c.id} className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer ${chefTier === c.id ? "border-[#D4B475] bg-[#1A202C]" : "border-white/10 bg-[#0F131A]"}`}>
                    <div className="flex items-center gap-3 text-sm">
                      <input type="radio" name="chef" checked={chefTier === c.id} onChange={() => setChefTier(c.id)} className="accent-[#D4B475]" />
                      <span>{c.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#D4B475]">{c.est === 0 ? "Included" : `Est. $${c.est.toLocaleString()}`}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 4. Provisioning & Wellness */}
            <div className="print-card rounded-2xl bg-[#131720] border border-white/10 p-6">
              <h2 className="font-serif text-2xl text-[#D4B475] mb-4">4. Bar, Wine, Provisioning &amp; Island Experiences</h2>
              <div className="space-y-2.5 mb-5">
                {PROVISIONING_TIERS.map((p) => (
                  <label key={p.id} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-white/10 bg-[#0F131A] cursor-pointer text-sm">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" checked={provisioning.includes(p.id)} onChange={() => toggleItem(provisioning, setProvisioning, p.id)} className="accent-[#D4B475]" />
                      <span>{p.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#D4B475]">Est. ${p.est.toLocaleString()}</span>
                  </label>
                ))}
              </div>
              <div className="space-y-2.5 mb-4">
                {ADDONS.map((a) => (
                  <label key={a.id} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-white/10 bg-[#0F131A] cursor-pointer text-sm">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" checked={addons.includes(a.id)} onChange={() => toggleItem(addons, setAddons, a.id)} className="accent-[#D4B475]" />
                      <span>{a.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#D4B475]">{a.est === 0 ? "Complimentary Concierge" : `Est. $${a.est.toLocaleString()}`}</span>
                  </label>
                ))}
              </div>
              <label className="block text-sm">
                <span className="text-xs uppercase tracking-wider text-[#A6A095]">Dietary Preferences, Allergies &amp; Celebration Notes</span>
                <textarea rows={3} value={dietaryNotes} onChange={(e) => setDietaryNotes(e.target.value)} placeholder="e.g., Nut allergy for 1 guest, prefer Dom Pérignon & Cloudy Bay Sauvignon Blanc, celebrating 50th anniversary..." className="mt-1 w-full rounded-lg bg-[#0B0D10] border border-white/15 px-3 py-2 text-white" />
              </label>
            </div>
          </div>

          {/* Right Column: Live Summary & 1-Click Dispatch */}
          <aside className="print-card lg:sticky lg:top-24 rounded-2xl bg-[#131720] border border-[#D4B475]/50 p-6 space-y-5">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">Live Concierge Summary</div>
              <div className="text-3xl font-serif text-white mt-1" data-testid="concierge-est-total">
                ${summary.estTotal.toLocaleString()} <span className="text-sm text-[#A6A095] font-sans">USD est.</span>
              </div>
              <p className="text-xs text-[#A6A095] mt-1">Zero concierge planning fee. Third-party charters, spa &amp; provisioning confirmed at exact vendor rates.</p>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs space-y-2 text-[#D8D1C4]">
              <div><strong className="text-white">Party:</strong> {totalGuests} guests ({adults}A / {children}C) &bull; {checkIn} → {checkOut}</div>
              <div><strong className="text-white">Transfer:</strong> {summary.tObj.label}</div>
              <div><strong className="text-white">Chef:</strong> {summary.cObj.label}</div>
              <div><strong className="text-white">Dining Venues:</strong> {summary.vObjs.map((v) => v.name).join(", ") || "None"}</div>
              <div><strong className="text-white">Provisioning:</strong> {summary.pObjs.length} package(s)</div>
              <div><strong className="text-white">Experiences:</strong> {summary.aObjs.length} selected</div>
            </div>

            <div className="no-print space-y-2.5 pt-2">
              <button type="button" onClick={handleCopy} className="w-full py-3 rounded-lg bg-[#D4B475] text-[#0B0D10] text-xs font-bold uppercase tracking-wider hover:bg-[#e5c98e]">
                {copied ? "✓ Copied Formatted WhatsApp Brief" : "1-Click Copy Formatted WhatsApp Brief"}
              </button>
              <a href={mailtoHref} className="block w-full text-center py-3 rounded-lg bg-[#1A202C] border border-[#D4B475]/50 text-[#D4B475] text-xs font-bold uppercase tracking-wider hover:bg-[#232B3A]">
                1-Click Pre-Filled Concierge Email
              </a>
              <button type="button" onClick={() => window.print()} className="w-full py-2.5 rounded-lg bg-white/5 border border-white/15 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white/10">
                Print / Save Luxury Itinerary PDF
              </button>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs text-[#CFC7BA] space-y-1">
              <div className="uppercase tracking-[0.18em] text-[#D4B475] font-semibold">Direct USD Bank Wire Privilege (Extra 2% Off Accommodation)</div>
              <p>
                Settle direct &amp; broker stays by USD bank wire via <strong>AQUIA Anguilla — Operated by Vastward Ltd</strong> with zero credit-card surcharge and an extra 2% direct accommodation privilege.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
