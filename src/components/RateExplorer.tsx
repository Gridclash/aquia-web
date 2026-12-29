"use client";

import { useMemo, useState } from "react";
import scheduleData from "@/data/schedule.json";
import { SITE, buildGuestyDeepLink } from "@/config/site";

type ScheduleBlock = {
  id: number;
  startDate: string;
  endDate: string;
  price: number;
  minNights: number;
  label: string;
};

const BLOCKS = scheduleData.blocks as ScheduleBlock[];
const AIRBNB_MARKUP = 0.1834;
const GST_RATE = 0.13;
const SERVICE_CHARGE_RATE = 0.10;
const COMBINED_TAX_SC = GST_RATE + SERVICE_CHARGE_RATE; // 23% non-compounding

function fmtUSD(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function RateExplorer({
  onCurateStay,
}: {
  onCurateStay?: (defaults?: { checkIn?: string; checkOut?: string }) => void;
}) {
  const [filter, setFilter] = useState<"all" | "soft" | "2027" | "2028">("all");
  const [selectedBlockId, setSelectedBlockId] = useState<number>(2); // Default: Early Jan Soft Opening $4,200/nt
  const [nights, setNights] = useState<number>(5);
  const [hideProposalPrices, setHideProposalPrices] = useState(false);
  const [proposalCopied, setProposalCopied] = useState(false);
  const [trustOpen, setTrustOpen] = useState(false);

  const selectedBlock = useMemo(
    () => BLOCKS.find((b) => b.id === selectedBlockId) || BLOCKS[0],
    [selectedBlockId]
  );

  const effectiveNights = Math.max(nights, selectedBlock.minNights);

  const checkIn = selectedBlock.startDate;
  const checkOut = addDays(checkIn, effectiveNights);

  // Night-by-night stay math across seasonal blocks (matches Guesty Pro exact pricing on cross-season stays)
  const directAccommodation = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < effectiveNights; i++) {
      const iso = addDays(checkIn, i);
      const match = BLOCKS.find((b) => iso >= b.startDate && iso <= b.endDate);
      sum += match ? match.price : selectedBlock.price;
    }
    return sum;
  }, [checkIn, effectiveNights, selectedBlock.price]);

  const directNightNet = Math.round(directAccommodation / effectiveNights);
  const directNightAllIn = Math.round(directNightNet * (1 + COMBINED_TAX_SC));
  const otaNightNet = Math.round(directNightNet * (1 + AIRBNB_MARKUP));
  const otaNightAllIn = Math.round(otaNightNet * (1 + COMBINED_TAX_SC));
  const nightSavings = otaNightAllIn - directNightAllIn;

  const directGst = Math.round(directAccommodation * GST_RATE);
  const directServiceCharge = Math.round(directAccommodation * SERVICE_CHARGE_RATE);
  const directTotal = directAccommodation + directGst + directServiceCharge;

  const otaAccommodation = Math.round(directAccommodation * (1 + AIRBNB_MARKUP));
  const otaTotal = Math.round(otaAccommodation * (1 + COMBINED_TAX_SC));
  const staySavings = otaTotal - directTotal;

  const filteredBlocks = useMemo(() => {
    if (filter === "soft") return BLOCKS.filter((b) => b.id <= 4);
    if (filter === "2027") return BLOCKS.filter((b) => b.startDate.startsWith("2027"));
    if (filter === "2028") return BLOCKS.filter((b) => b.startDate.startsWith("2028"));
    return BLOCKS;
  }, [filter]);

  const deepLink = buildGuestyDeepLink(checkIn, checkOut, 4);

  return (
    <div className="space-y-10">
      {/* Direct Savings & Soft Opening Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#C9A96E]/45 aq-elevated p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/45 bg-[#C9A96E]/10 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
              Direct Estate Privilege · Save up to 17% by Booking Direct
            </div>
            <h3 className="font-serif text-2xl md:text-4xl aq-ink">
              Per-Night Direct Estate Rates — From $5,800 / Night
            </h3>
            <p className="text-sm aq-muted leading-relaxed">
              Reserve directly through Aquia.ai with zero OTA commission markups — transparent per-night rates from January 15, 2027 through January 2029 (+13% GenST &amp; +10% Service Charge, $0 cleaning fee).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {selectedBlock.price >= 22000 ? (
              <a
                href={`mailto:${SITE.conciergeEmail}?subject=${encodeURIComponent(`AQUIA Festive Stay Request (${checkIn} to ${checkOut})`)}`}
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C9A96E] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#090A0C] transition hover:opacity-90"
              >
                Request Festive Stay (Concierge)
              </a>
            ) : (
              <a
                href={deepLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C9A96E] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#090A0C] transition hover:opacity-90"
              >
                Book Direct &amp; Save Up to 17%
              </a>
            )}
            {onCurateStay && (
              <button
                type="button"
                onClick={() => onCurateStay({ checkIn, checkOut })}
                className="inline-flex shrink-0 items-center justify-center rounded-full border aq-border px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] aq-ink transition hover:border-[#C9A96E]"
              >
                Curate Custom Stay
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Direct-Only Value-Add Privileges (7+ Night Direct Stays) */}
      <div className="rounded-2xl border border-[#C9A96E]/35 aq-elevated p-5 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
              Exclusive Direct-Booking Privileges · Aquia.ai Only
            </p>
            <h3 className="font-serif text-2xl aq-ink mt-1">
              Complimentary on 7+ Night Direct Stays (Not Offered on OTAs)
            </h3>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] aq-muted">
            Plus Extra 2% Off via Bank Wire
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            [
              "Seamless Arrival",
              "Complimentary private VIP boat transfer from Sint Maarten (SXM) to Anguilla (or AXA FBO tarmac welcome).",
            ],
            [
              "First Night at AQUIA",
              "Complimentary private chef welcome dinner served in the 14-seat oceanfront dining gazebo.",
            ],
            [
              "Wellness Pavilion Reset",
              "Complimentary in-villa couples massage plus full indoor cold spa pool & Scandinavian sauna contrast session.",
            ],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-xl border aq-border aq-surface p-4 space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] aq-accent">{title}</p>
              <p className="text-xs aq-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Per-Night & Stay Direct vs. OTA Calculator */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5 rounded-2xl border aq-border aq-elevated p-5 sm:p-8 space-y-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
              Transparent Per-Night Pricing
            </p>
            <h3 className="font-serif text-2xl aq-ink mt-1">
              Direct vs. OTA Per-Night Calculator
            </h3>
          </div>

          <div className="space-y-4">
            <div className="min-w-0">
              <label className="block font-mono text-[10px] uppercase tracking-[0.18em] aq-muted mb-2">
                Select Seasonal Window
              </label>
              <select
                value={selectedBlockId}
                onChange={(e) => {
                  const id = Number(e.target.value);
                  setSelectedBlockId(id);
                  const blk = BLOCKS.find((b) => b.id === id);
                  if (blk && nights < blk.minNights) setNights(blk.minNights);
                }}
                className="w-full max-w-full truncate rounded-lg border aq-border aq-bg px-3 py-3 text-sm aq-ink focus:border-[#C9A96E] focus:outline-none"
              >
                {BLOCKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label} — {fmtUSD(b.price)}/nt
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] aq-muted mb-2">
                <span>Length of Stay</span>
                <span className="aq-accent font-semibold">
                  {effectiveNights} Nights (Min {selectedBlock.minNights}n)
                </span>
              </div>
              <input
                type="range"
                min={selectedBlock.minNights}
                max={14}
                value={effectiveNights}
                onChange={(e) => setNights(Number(e.target.value))}
                className="w-full accent-[#C9A96E] cursor-pointer"
              />
            </div>
          </div>

          {/* Per-Night Comparison Strip */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border aq-border aq-surface p-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] aq-muted">
                Direct Rate / Night
              </p>
              <p className="font-serif text-2xl aq-ink mt-0.5">{fmtUSD(directNightNet)}</p>
              <p className="font-mono text-[10px] aq-muted">
                {fmtUSD(directNightAllIn)}/nt all-in (+23%)
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] aq-muted">
                Typical OTA / Night
              </p>
              <p className="font-serif text-2xl aq-muted line-through mt-0.5">{fmtUSD(otaNightNet)}</p>
              <p className="font-mono text-[10px] aq-accent">
                Save {fmtUSD(nightSavings)} / night Direct
              </p>
            </div>
          </div>

          {/* Stay Breakdown */}
          <div className="space-y-2 border-t aq-border pt-4 text-sm">
            <div className="flex justify-between aq-muted">
              <span>
                {effectiveNights} nights × {fmtUSD(directNightNet)}/night Net
              </span>
              <span className="aq-ink">{fmtUSD(directAccommodation)}</span>
            </div>
            <div className="flex justify-between aq-muted">
              <span>Anguilla GenST (13%)</span>
              <span className="aq-ink">{fmtUSD(directGst)}</span>
            </div>
            <div className="flex justify-between aq-muted">
              <span>Estate Service Charge (10%)</span>
              <span className="aq-ink">{fmtUSD(directServiceCharge)}</span>
            </div>
            <div className="flex justify-between aq-muted">
              <span>Cleaning Fee</span>
              <span className="aq-accent">$0</span>
            </div>
            <div className="flex justify-between border-t aq-border pt-3 text-base font-semibold aq-ink">
              <span>Direct All-In Stay Total (Card)</span>
              <span className="font-serif text-xl aq-accent">{fmtUSD(directTotal)}</span>
            </div>
            <div className="rounded-lg border border-[#C9A96E]/35 bg-[#C9A96E]/10 px-4 py-2.5 text-xs aq-ink flex items-center justify-between">
              <span>Total Direct Savings vs. Airbnb/OTA</span>
              <strong className="font-mono aq-accent">SAVE {fmtUSD(staySavings)}</strong>
            </div>
            <div className="rounded-lg border aq-border aq-surface px-4 py-2.5 text-xs aq-ink flex items-center justify-between gap-2">
              <div>
                <span className="font-semibold">Bank Wire Privilege (Extra 2% Off)</span>
                <p className="font-mono text-[10px] aq-muted mt-0.5">
                  Save an extra {fmtUSD(Math.round(directAccommodation * 0.02))} via direct wire — no card fees
                </p>
              </div>
              <strong className="font-serif text-base aq-accent shrink-0">
                {fmtUSD(directTotal - Math.round(directAccommodation * 0.02))}
              </strong>
            </div>
          </div>

          {selectedBlock.price >= 22000 ? (
            <a
              href={`mailto:stay@aquia.ai?subject=${encodeURIComponent(
                `AQUIA Festive Request to Book — ${checkIn} to ${checkOut} (${effectiveNights} Nights)`
              )}&body=${encodeURIComponent(
                `Hello AQUIA Concierge,\n\nI would like to request a Festive hold for ${checkIn} to ${checkOut} (${effectiveNights} nights, ${selectedBlock.label}).\nEstimated Direct All-In: ${fmtUSD(directTotal)} (or ${fmtUSD(directTotal - Math.round(directAccommodation * 0.02))} via 2% Bank Wire Privilege).\n\nParty size:\nPreferred check-in / flight arrival:\n`
              )}`}
              className="flex w-full items-center justify-center rounded-full bg-[#C9A96E] px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#090A0C] transition hover:opacity-90"
            >
              Request Festive Stay (Concierge Contract) · {checkIn} to {checkOut}
            </a>
          ) : (
            <a
              href={deepLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-full bg-[#C9A96E] px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#090A0C] transition hover:opacity-90"
            >
              Instant Card Checkout · {checkIn} to {checkOut}
            </a>
          )}

          <a
            href={`https://wa.me/17866229479?text=${encodeURIComponent(
              `Hello AQUIA Concierge — I'd like to reserve ${checkIn} to ${checkOut} (${effectiveNights} nights, ${selectedBlock.label}) via Bank Wire with the 2% Direct Wire Privilege (est. ${fmtUSD(
                directTotal - Math.round(directAccommodation * 0.02)
              )} all-in). Please send wire details & hold confirmation.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-full border border-[#C9A96E] bg-[#C9A96E]/10 px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] aq-accent transition hover:bg-[#C9A96E]/20"
          >
            Reserve via Bank Wire (Extra 2% Off · Save {fmtUSD(Math.round(directAccommodation * 0.02))})
          </a>

          {/* WhatsApp Pre-Filled Quote + Shareable Private Stay Proposal */}
          <div className="space-y-3 pt-1">
            <a
              href={`https://wa.me/17866229479?text=${encodeURIComponent(
                `Hello AQUIA Concierge — I'm inquiring about ${checkIn} to ${checkOut} (${effectiveNights} nights, ${selectedBlock.label}, est. ${fmtUSD(directTotal)} all-in direct). Could you confirm availability & hold options?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-full border border-[#C9A96E]/55 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] aq-accent transition hover:bg-[#C9A96E]/10"
            >
              WhatsApp Concierge With This Quote
            </a>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border aq-border aq-surface px-3.5 py-2.5">
              <label className="inline-flex items-center gap-2 text-[11px] aq-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={hideProposalPrices}
                  onChange={(e) => setHideProposalPrices(e.target.checked)}
                  className="accent-[#C9A96E]"
                />
                <span>Hide prices for guests</span>
              </label>
              <button
                type="button"
                onClick={async () => {
                  if (typeof window === "undefined") return;
                  const url = new URL("/dossier", window.location.origin);
                  url.searchParams.set("checkIn", checkIn);
                  url.searchParams.set("nights", String(effectiveNights));
                  if (hideProposalPrices) url.searchParams.set("hidePrices", "1");
                  try {
                    await navigator.clipboard.writeText(url.toString());
                    setProposalCopied(true);
                    setTimeout(() => setProposalCopied(false), 2400);
                  } catch {
                    setProposalCopied(false);
                  }
                }}
                className="font-mono text-[10px] uppercase tracking-[0.16em] aq-accent hover:underline"
              >
                {proposalCopied ? "Stay Proposal Link Copied" : "Copy Private Stay Link"}
              </button>
            </div>

            {/* Verified-Owner Direct Booking Protection */}
            <div className="rounded-xl border aq-border px-4 py-3">
              <button
                type="button"
                onClick={() => setTrustOpen((v) => !v)}
                className="flex w-full items-center justify-between text-left font-mono text-[10px] uppercase tracking-[0.18em] aq-muted hover:aq-ink"
              >
                <span>Direct Booking Protection &amp; Verification</span>
                <span className="aq-accent">{trustOpen ? "Hide" : "Details"}</span>
              </button>
              {trustOpen && (
                <ul className="mt-3 space-y-1.5 border-t aq-border pt-3 text-xs aq-muted leading-relaxed">
                  <li>— Operated directly by Vastward Ltd (registered Anguilla estate operator).</li>
                  <li>— Instant card checkout is securely hosted by Guesty Pro, AQUIA&apos;s official booking engine.</li>
                  <li>— Wire instructions are always voice-verified via {SITE.conciergePhone} before any transfer.</li>
                  <li>— Clear terms: 13% Anguilla GenST, 10% Service Charge, $0 cleaning fee, $3,000 refundable damage authorization.</li>
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Right: Complete 24-Month Per-Night Rate Schedule */}
        <div className="min-w-0 lg:col-span-7 rounded-2xl border aq-border aq-elevated p-5 sm:p-8 flex flex-col">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
                24-Month Live Schedule (Jan 2027 – Jan 2029)
              </p>
              <h3 className="font-serif text-2xl aq-ink mt-1">
                Per-Night Seasonal Rates
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "All Windows"],
                  ["soft", "Soft Opening"],
                  ["2027", "2027"],
                  ["2028", "2028"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
                    filter === key
                      ? "border-[#C9A96E] bg-[#C9A96E] text-[#090A0C] font-semibold"
                      : "aq-border aq-muted hover:border-[#C9A96E]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="aq-scroll overflow-x-auto max-h-[470px] overflow-y-auto pr-1">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 aq-surface font-mono text-[10px] uppercase tracking-[0.14em] aq-muted">
                <tr>
                  <th className="py-3 px-3">Season &amp; Dates</th>
                  <th className="py-3 px-3 text-right">Direct / Night</th>
                  <th className="py-3 px-3 text-right">All-In / Night</th>
                  <th className="py-3 px-3 text-right">Min</th>
                  <th className="py-3 px-3 text-right">Save / Night</th>
                </tr>
              </thead>
              <tbody className="divide-y aq-border">
                {filteredBlocks.map((b) => {
                  const allInNt = Math.round(b.price * (1 + COMBINED_TAX_SC));
                  const otaAllInNt = Math.round(b.price * (1 + AIRBNB_MARKUP) * (1 + COMBINED_TAX_SC));
                  const saveNt = otaAllInNt - allInNt;
                  const isSel = b.id === selectedBlockId;
                  return (
                    <tr
                      key={b.id}
                      onClick={() => {
                        setSelectedBlockId(b.id);
                        if (nights < b.minNights) setNights(b.minNights);
                      }}
                      className={`cursor-pointer transition ${
                        isSel ? "bg-[#C9A96E]/15" : "hover:bg-[#C9A96E]/5"
                      }`}
                    >
                      <td className="py-3 px-3">
                        <div className="font-medium aq-ink">{b.label}</div>
                        <div className="font-mono text-[10px] aq-muted">
                          {b.startDate} → {b.endDate}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-semibold aq-ink">
                        {fmtUSD(b.price)}/nt
                      </td>
                      <td className="py-3 px-3 text-right font-mono aq-muted">
                        {fmtUSD(allInNt)}/nt
                      </td>
                      <td className="py-3 px-3 text-right font-mono aq-muted">
                        {b.minNights}n
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-semibold aq-accent">
                        +{fmtUSD(saveNt)}/nt
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] aq-muted">
            All rates USD per night · 13% Anguilla GenST + 10% Service Charge · $3,000 refundable damage hold authorized 3 days pre-check-in · Direct USD bank wire settlement available (extra 2% off accommodation).
          </p>
        </div>
      </div>
    </div>
  );
}
