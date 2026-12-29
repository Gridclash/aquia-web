"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import scheduleData from "@/data/schedule.json";
import { SITE } from "@/config/site";

type ScheduleBlock = {
  id: number;
  startDate: string;
  endDate: string;
  price: number;
  minNights: number;
  label: string;
};

const BLOCKS = scheduleData.blocks as ScheduleBlock[];

function fmtUSD(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function EstateDossierPage() {
  const [advisorMode, setAdvisorMode] = useState(false);
  const [agencyName, setAgencyName] = useState("");
  const [grossRates, setGrossRates] = useState(false);
  const [proposalCheckIn, setProposalCheckIn] = useState<string | null>(null);
  const [proposalNights, setProposalNights] = useState<number | null>(null);
  const [hidePrices, setHidePrices] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("advisor") === "1") setAdvisorMode(true);
    const ag = params.get("agency");
    if (ag) {
      setAgencyName(ag.slice(0, 48));
      setAdvisorMode(true);
    }
    const ci = params.get("checkIn");
    const nt = Number(params.get("nights"));
    if (ci) setProposalCheckIn(ci);
    if (nt >= 1 && nt <= 30) setProposalNights(nt);
    if (params.get("hidePrices") === "1") setHidePrices(true);
    if (params.get("gross") === "1") setGrossRates(true);
  }, []);

  const toggleGrossRates = () => {
    const next = !grossRates;
    setGrossRates(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next) url.searchParams.set("gross", "1");
      else url.searchParams.delete("gross");
      window.history.replaceState({}, "", url.toString());
    }
  };

  const toggleAdvisor = () => {
    const next = !advisorMode;
    setAdvisorMode(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next) url.searchParams.set("advisor", "1");
      else url.searchParams.delete("advisor");
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#141517] py-10 px-6">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Top Action Bar (Hidden on Print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#141517]/15 pb-4">
          {advisorMode ? (
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#525760]">
              Private Advisor Presentation
            </span>
          ) : (
            <Link
              href="/"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#525760] hover:text-[#141517]"
            >
              Back to AQUIA
            </Link>
          )}
          <div className="flex flex-wrap items-center gap-2.5">
            {advisorMode && (
              <>
                <input
                  type="text"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value.slice(0, 48))}
                  placeholder="Co-brand agency name"
                  className="rounded-full border border-[#141517]/20 bg-white px-3.5 py-1.5 font-mono text-[10px] text-[#141517] placeholder:text-[#525760]/70 focus:border-[#9C7A3C] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={toggleGrossRates}
                  className={`rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                    grossRates
                      ? "border-[#141517] bg-[#141517] text-[#F5F2EB]"
                      : "border-[#141517]/20 text-[#141517] hover:border-[#9C7A3C]"
                  }`}
                >
                  {grossRates ? "Gross-Up (+15% Agency Comm)" : "Parity Rates (10% Comm Incl.)"}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={toggleAdvisor}
              className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
                advisorMode
                  ? "border-[#9C7A3C] bg-[#9C7A3C] text-white"
                  : "border-[#141517]/20 text-[#141517] hover:border-[#9C7A3C]"
              }`}
            >
              {advisorMode ? "Advisor Mode: ON" : "Advisor Mode"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full bg-[#141517] px-5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5F2EB]"
            >
              Download / Print Estate Dossier
            </button>
          </div>
        </div>

        {/* Executive Dossier Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9C7A3C]">
              {agencyName
                ? `Prepared Exclusively by ${agencyName} · West End, Anguilla`
                : "Executive Estate Dossier · 18°10'N · 63°09'W · West End, Anguilla"}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#525760]">
              5.0 Rated · 22 Verified Early Reviews · Top 5% on Airbnb
            </p>
          </div>
          {proposalCheckIn && (
            <div className="rounded-xl border border-[#9C7A3C]/45 bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9C7A3C]">
                Private Stay Proposal · Arrival {proposalCheckIn}
                {proposalNights ? ` · ${proposalNights} Nights` : ""}
              </p>
              <span className="font-mono text-[10px] text-[#525760]">
                7 Bedrooms · 9.5 Bathrooms · Up to 13 Guests
              </span>
            </div>
          )}
          <h1 className="sr-only">AQUIA Ocean Villa &amp; Spa — Anguilla</h1>
          <img
            src="/brand/aquia-logo-gold-lightbg.png"
            alt="AQUIA Ocean Villa & Spa"
            className="w-[240px] sm:w-[300px] h-auto object-contain"
          />
          <p className="text-sm text-[#525760] max-w-3xl leading-relaxed">
            15,000 sq. ft. private two-building oceanfront smart estate at The Arch in West End, Anguilla — pairing a 4-level oceanfront Main Residence with a dedicated 2-level Wellness, Cinema &amp; Guest Pavilion. 2-minute walk to a quiet white-sand beach and minutes from award-winning Rendezvous Bay, Meads Bay, and Shoal Bay West. Next open 2027 check-in January 15, 2027.{advisorMode ? "" : " Save up to 17% by booking direct."}
          </p>
          <div className="overflow-hidden rounded-xl border border-[#141517]/15 h-60">
            <img
              src={SITE.photos.infinityHero}
              alt="AQUIA Anguilla Oceanfront Infinity Pool"
              className="h-full w-full object-cover"
            />
          </div>
        </header>

        {/* Core Specifications Grid */}
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#141517]/15 bg-white p-5 space-y-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9C7A3C] font-semibold">
              Compound &amp; Suites
            </h2>
            <ul className="space-y-1.5 text-xs text-[#141517]/85">
              <li>— 15,000 sq. ft. across 2 independent buildings (6 sculpted levels)</li>
              <li>— 7 Bedrooms: 6 Super-King luxury en-suite suites + 1 private single bedroom</li>
              <li>— 9.5 Bathrooms · Maximum Occupancy 13 Guests</li>
              <li>— 360° panoramic Caribbean views (sunrise to Saba sunset)</li>
              <li>— Portrait smart control tablet in every room · 14 Sonos acoustic zones</li>
              <li>— Japanese smart toilets · Backup power continuity · High-speed fiber Wi-Fi</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#141517]/15 bg-white p-5 space-y-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9C7A3C] font-semibold">
              Pools, Wellness &amp; Hospitality
            </h2>
            <ul className="space-y-1.5 text-xs text-[#141517]/85">
              <li>— 2 Private Pools &amp; Wellness Spa: heated outdoor infinity pool + indoor cold spa pool paired with a private Finnish sauna</li>
              <li>— Couples massage suite, Technogym fitness studio &amp; Pilates reformer</li>
              <li>— Private tiered home cinema, full arcade room, bar &amp; pool table</li>
              <li>— 4 dining venues including 14-seat oceanfront gazebo, 4th-floor rooftop deck &amp; ocean-view guest kitchen (plus separate back-of-house commercial-grade chef&apos;s kitchen)</li>
              <li>— Daily housekeeping, complimentary daily continental breakfast &amp; dedicated concierge</li>
              <li>— Year-round in-house chef (pay-per-order house menu, room service, kids menu &amp; drinks via in-room tablets or staff) + fine-dining gastronomic chef on request</li>
              <li>— Pets allowed on request · SXM boat charter &amp; AXA FBO aviation transfers on request</li>
            </ul>
          </div>
        </section>

        {/* Per-Night 2027-2028 Seasonal Schedule (Hidden if organizer checked Hide Prices) */}
        {!hidePrices && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl">
              2027–2029 Per-Night {grossRates ? "Gross (incl. 15% Advisor Comm)" : advisorMode ? "Published Parity" : "Direct"} Rate Schedule (USD)
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7A3C]">
              {grossRates ? "15% Advisor Commission Included" : advisorMode ? "Published Parity Rates (10% Advisor Comm Incl.)" : "Save up to 17% Direct"} · +13% GenST &amp; +10% Service Charge
            </span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[#141517]/15 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#141517] text-[#F5F2EB] font-mono text-[10px] uppercase tracking-[0.14em]">
                <tr>
                  <th className="py-2.5 px-3">Season Window</th>
                  <th className="py-2.5 px-3">Dates</th>
                  <th className="py-2.5 px-3 text-right">{grossRates ? "Gross / Night" : "Published / Night"}</th>
                  <th className="py-2.5 px-3 text-right">All-In / Night (+23%)</th>
                  <th className="py-2.5 px-3 text-right">Min</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141517]/10">
                {BLOCKS.slice(0, 16).map((b) => {
                  const displayPrice = grossRates ? Math.round(b.price / 0.85) : b.price;
                  return (
                  <tr key={b.id}>
                    <td className="py-2 px-3 font-medium">{b.label}</td>
                    <td className="py-2 px-3 font-mono text-[10px] text-[#525760]">
                      {b.startDate} → {b.endDate}
                    </td>
                    <td className="py-2 px-3 text-right font-mono font-semibold">
                      {fmtUSD(displayPrice)}/nt
                    </td>
                    <td className="py-2 px-3 text-right font-mono text-[#525760]">
                      {fmtUSD(Math.round(displayPrice * 1.23))}/nt
                    </td>
                    <td className="py-2 px-3 text-right font-mono">{b.minNights}n</td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="font-mono text-[10px] text-[#525760]">
            Year 2 (Jan 3, 2028 – Jan 4, 2029) follows identical seasonal per-night rates ({fmtUSD(grossRates ? Math.round(5800 / 0.85) : 5800)} Low · {fmtUSD(grossRates ? Math.round(6500 / 0.85) : 6500)} Spring/Summer · {fmtUSD(grossRates ? Math.round(8500 / 0.85) : 8500)} High Winter · {fmtUSD(grossRates ? Math.round(9200 / 0.85) : 9200)} Presidents&apos; Day/Easter · {fmtUSD(grossRates ? Math.round(10500 / 0.85) : 10500)} Thanksgiving · {fmtUSD(grossRates ? Math.round(22000 / 0.85) : 22000)} Festive). Complimentary daily continental breakfast · Year-round in-house chef (pay-per-order room service, house &amp; kids menu via tablets) + fine-dining chef on request · $0 cleaning fee · +13% GenST &amp; +10% Service Charge · $3,000 refundable damage hold authorized 3 days pre-check-in.
          </p>
        </section>
        )}

        {/* Footer — Automatically Unbranded in Advisor Mode */}
        <footer className="border-t border-[#141517]/15 pt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#525760]">
          {advisorMode ? (
            <>
              <span>AQUIA · WEST END, ANGUILLA · PRIVATE CLIENT DOSSIER</span>
              <span>ENQUIRE THROUGH YOUR TRAVEL ADVISOR</span>
            </>
          ) : (
            <>
              <span>AQUIA · WEST END, ANGUILLA · OPERATED BY VASTWARD LTD.</span>
              <span>
                {SITE.conciergeEmail} · {SITE.conciergePhone} · AQUIA.AI
              </span>
            </>
          )}
        </footer>
      </div>
    </div>
  );
}
