"use client";

import { useState } from "react";
import ratesData from "@/data/rates.json";
import { SITE } from "@/config/site";

export default function BrokerCalculator() {
  const [commPct, setCommPct] = useState<10 | 15 | 20>(10);
  const [selectedId, setSelectedId] = useState<number>(2);
  const [copied, setCopied] = useState(false);

  const block = ratesData.blocks.find((b) => b.id === selectedId) ?? ratesData.blocks[0];
  const commFrac = commPct / 100;
  // Standard 10% advisor commission is INCLUDED in published aquia.ai retail parity rates.
  // Optional 15% / 20% agency gross-up modes remain available if an agency adds on top.
  const isParity = commPct === 10;
  const rackNightly = isParity ? block.price : Math.round(block.price / (1 - commFrac));
  const netNightly = isParity ? Math.round(block.price * (1 - commFrac)) : block.price;
  const commPerNight = rackNightly - netNightly;
  const comm5n = commPerNight * 5;
  const comm7n = commPerNight * 7;

  const copyIcal = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(SITE.icalLabel).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-[#D4B475]/40 bg-[#12161E] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#D4B475]">Interactive Commission Calculator</div>
            <h2 className="text-2xl font-serif text-white mt-1">Published Parity vs. Commissionable Rack (All {ratesData.blocks.length} Windows)</h2>
          </div>
          <div className="flex gap-2">
            {([10, 15, 20] as const).map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setCommPct(pct)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold border transition ${
                  commPct === pct
                    ? "bg-[#D4B475] text-[#0B0D10] border-[#D4B475]"
                    : "bg-[#181D27] text-[#E8E2D5] border-white/15 hover:border-[#D4B475]/60"
                }`}
              >
                {pct}% Comm
              </button>
            ))}
          </div>
        </div>

        <label className="block mb-5">
          <span className="block text-xs uppercase tracking-widest text-[#A6A095] mb-2">Select Seasonal Window</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(Number(e.target.value))}
            className="w-full rounded-lg bg-[#181D27] border border-white/15 px-3 py-3 text-sm text-white"
          >
            {ratesData.blocks.map((b) => (
              <option key={b.id} value={b.id}>
                #{b.id} — {b.label} ({b.startDate} to {b.endDate}) — ${b.price.toLocaleString()}/nt Published ({b.minNights}n min)
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-lg bg-[#181D27] p-4 border border-[#D4B475]/40">
            <div className="text-xs uppercase tracking-wider text-[#D4B475]">
              {isParity ? "Published Parity Rate (10% Comm Incl.)" : `Client Rack Rate (${commPct}% Gross-Up)`}
            </div>
            <div className="text-2xl font-serif text-[#D4B475] mt-1">${rackNightly.toLocaleString()}<span className="text-xs text-[#A6A095]">/nt</span></div>
            <div className="text-xs text-[#A6A095] mt-1">+13% GenST &amp; +10% Service Charge ($0 cleaning fee)</div>
          </div>
          <div className="rounded-lg bg-[#181D27] p-4 border border-white/10">
            <div className="text-xs uppercase tracking-wider text-[#A6A095]">Vastward Net Settlement</div>
            <div className="text-2xl font-serif text-white mt-1">${netNightly.toLocaleString()}<span className="text-xs text-[#A6A095]">/nt</span></div>
            <div className="text-xs text-[#A6A095] mt-1">Min {block.minNights} nights{block.price >= 22000 ? " · Request to Book" : ""}</div>
          </div>
          <div className="rounded-lg bg-[#181D27] p-4 border border-white/10">
            <div className="text-xs uppercase tracking-wider text-[#A6A095]">Advisor Commission (5-Night Stay)</div>
            <div className="text-2xl font-serif text-emerald-400 mt-1">${comm5n.toLocaleString()}</div>
            <div className="text-xs text-[#A6A095] mt-1">{isParity ? "Included in published rate (full parity)" : "Protected on top of Net"}</div>
          </div>
          <div className="rounded-lg bg-[#181D27] p-4 border border-white/10">
            <div className="text-xs uppercase tracking-wider text-[#A6A095]">Advisor Commission (7-Night Stay)</div>
            <div className="text-2xl font-serif text-emerald-400 mt-1">${comm7n.toLocaleString()}</div>
            <div className="text-xs text-[#A6A095] mt-1">$0 cleaning fee</div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#12161E] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#D4B475]">Live Calendar Sync</div>
          <div className="text-sm text-[#E8E2D5] mt-1">{SITE.icalLabel}</div>
        </div>
        <button
          type="button"
          onClick={copyIcal}
          className="px-4 py-2 rounded-lg bg-[#D4B475] text-[#0B0D10] text-xs font-bold uppercase tracking-wider hover:bg-[#e5c98e]"
        >
          {copied ? "Copied Sync Reference" : "Copy Guesty PMS / iCal Note"}
        </button>
      </div>
    </div>
  );
}
