"use client";

import { useMemo, useState } from "react";
import ratesData from "@/data/rates.json";
import { buildGuestyDeepLink } from "@/config/site";

type RateBlock = {
  id: number;
  startDate: string;
  endDate: string;
  price: number;
  minNights: number;
  label: string;
};

const BLOCKS: RateBlock[] = ratesData.blocks;

function findBlockForDate(iso: string): RateBlock {
  const hit = BLOCKS.find((b) => iso >= b.startDate && iso <= b.endDate);
  return (
    hit ?? {
      id: 0,
      startDate: iso,
      endDate: iso,
      price: 8800,
      minNights: 5,
      label: "Peak Winter Base",
    }
  );
}

function enumerateNights(checkIn: string, checkOut: string): string[] {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return [];
  const out: string[] = [];
  const cur = new Date(start);
  while (cur < end && out.length < 60) {
    out.push(cur.toISOString().slice(0, 10));
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return out;
}

export default function BookingBar() {
  const [checkIn, setCheckIn] = useState("2027-02-01");
  const [checkOut, setCheckOut] = useState("2027-02-06");
  const [guests, setGuests] = useState(10);

  const calc = useMemo(() => {
    const nights = enumerateNights(checkIn, checkOut);
    if (nights.length === 0) {
      return { valid: false, error: "Select a check-out date after check-in.", nightsCount: 0, directSubtotal: 0, gst: 0, directTotal: 0, airbnbPreTax: 0, savings: 0, requiredMin: 4, seasonLabel: "" };
    }
    const firstBlock = findBlockForDate(nights[0]);
    const requiredMin = Math.max(...nights.map((d) => findBlockForDate(d).minNights));
    const directSubtotal = nights.reduce((sum, d) => sum + findBlockForDate(d).price, 0);
    const gst = Math.round(directSubtotal * ratesData.gstRate);
    const directTotal = directSubtotal + gst;
    const airbnbPreTax = Math.round(directSubtotal * (1 + ratesData.airbnbMarkup));
    const savings = airbnbPreTax - directSubtotal;

    if (nights.length < requiredMin) {
      return {
        valid: false,
        error: `${firstBlock.label} requires a minimum ${requiredMin}-night stay (${nights.length} selected).`,
        nightsCount: nights.length,
        directSubtotal,
        gst,
        directTotal,
        airbnbPreTax,
        savings,
        requiredMin,
        seasonLabel: firstBlock.label,
      };
    }

    return {
      valid: true,
      error: "",
      nightsCount: nights.length,
      directSubtotal,
      gst,
      directTotal,
      airbnbPreTax,
      savings,
      requiredMin,
      seasonLabel: firstBlock.label,
    };
  }, [checkIn, checkOut]);

  const deepLink = buildGuestyDeepLink(checkIn, checkOut, guests);

  return (
    <>
      <div
        id="direct-booking-bar"
        className="w-full max-w-5xl mx-auto rounded-xl border border-[#D4B475]/40 bg-[#0F131A]/95 backdrop-blur-md p-5 md:p-6 shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs uppercase tracking-[0.22em] text-[#D4B475] font-semibold">
            Direct Booking Engine &bull; 0% OTA Commission &bull; 48h Advance Notice
          </span>
          <span className="text-xs text-[#C9C1B4]">
            $0 Cleaning Fee &bull; 13% Anguilla GST
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <label className="block">
            <span className="block text-[11px] uppercase tracking-widest text-[#A6A095] mb-1">Check-In</span>
            <input
              type="date"
              value={checkIn}
              min="2026-12-16"
              max="2029-01-01"
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full rounded-lg bg-[#171C26] border border-white/15 px-3 py-2.5 text-sm text-[#F5F1E8] focus:border-[#D4B475] focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="block text-[11px] uppercase tracking-widest text-[#A6A095] mb-1">Check-Out</span>
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              max="2029-01-07"
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full rounded-lg bg-[#171C26] border border-white/15 px-3 py-2.5 text-sm text-[#F5F1E8] focus:border-[#D4B475] focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="block text-[11px] uppercase tracking-widest text-[#A6A095] mb-1">Guests (Max 13)</span>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full rounded-lg bg-[#171C26] border border-white/15 px-3 py-2.5 text-sm text-[#F5F1E8] focus:border-[#D4B475] focus:outline-none"
            >
              {Array.from({ length: 13 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
          </label>
          <a
            href={deepLink}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="guesty-deeplink-cta"
            className={`block text-center rounded-lg px-4 py-2.5 text-sm font-semibold tracking-wider uppercase transition ${
              calc.valid
                ? "bg-[#D4B475] text-[#0B0D10] hover:bg-[#e3c68a]"
                : "bg-white/10 text-[#A6A095] pointer-events-none"
            }`}
          >
            Book Direct Now
          </a>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          {calc.valid ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div>
                <div className="text-[#A6A095] text-xs uppercase tracking-wider">Direct Subtotal ({calc.nightsCount}n &bull; {calc.seasonLabel})</div>
                <div className="text-lg font-medium text-white">
                  ${calc.directSubtotal.toLocaleString()} <span className="text-xs text-[#A6A095]">+ ${calc.gst.toLocaleString()} GST = <strong className="text-[#D4B475]">${calc.directTotal.toLocaleString()}</strong></span>
                </div>
              </div>
              <div>
                <div className="text-[#A6A095] text-xs uppercase tracking-wider">Airbnb Pre-Tax Equivalent (+18.34%)</div>
                <div className="text-lg text-[#A6A095] line-through">${calc.airbnbPreTax.toLocaleString()}</div>
              </div>
              <div className="md:text-right">
                <div className="text-[#D4B475] text-xs uppercase tracking-wider font-semibold">Direct Savings vs. Airbnb</div>
                <div className="text-lg font-semibold text-emerald-400">Save ${calc.savings.toLocaleString()} USD</div>
              </div>
            </div>
          ) : (
            <div className="text-sm text-amber-300">{calc.error}</div>
          )}
        </div>
      </div>

      {/* Sticky Mobile Bottom Direct-Booking Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B0D10]/95 border-t border-[#D4B475]/40 px-4 py-3 flex items-center justify-between gap-3 backdrop-blur-md">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-[#D4B475]">
            {calc.valid ? `Save $${calc.savings.toLocaleString()} Direct` : "AQUIA Direct"}
          </div>
          <div className="text-sm font-semibold text-white">
            {calc.valid ? `$${calc.directTotal.toLocaleString()} (${calc.nightsCount}n w/ GST)` : "From $4,500/nt Net"}
          </div>
        </div>
        <a
          href={deepLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-[#D4B475] text-[#0B0D10] px-4 py-2 text-xs font-bold uppercase tracking-wider"
        >
          Book Direct
        </a>
      </div>
    </>
  );
}
