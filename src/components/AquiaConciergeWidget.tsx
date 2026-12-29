"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ratesData from "@/data/rates.json";
import kb from "@/data/concierge_kb.json";
import { buildGuestyDeepLink } from "@/config/site";

type ChatMsg = {
  role: "assistant" | "user";
  text: string;
  ctaHref?: string;
  ctaLabel?: string;
  internalHref?: string;
  internalLabel?: string;
};

const QUICK_PROMPTS = [
  "Christmas & Jan Soft-Opening Rates",
  "Calculate Direct Savings vs. Airbnb",
  "7 Bedroom & Dining Layout",
  "SXM to Anguilla Sea Shuttles",
  "Travel Advisor / Broker Rates",
];

const MONTHS: Record<string, number> = {
  jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
  may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8,
  sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
};

function findRateForIso(iso: string) {
  return ratesData.blocks.find((b) => iso >= b.startDate && iso <= b.endDate) ?? null;
}

function quoteStay(ci: string, co: string, guests = 10) {
  const d1 = new Date(`${ci}T00:00:00Z`);
  const d2 = new Date(`${co}T00:00:00Z`);
  const rawNights = Math.round((d2.getTime() - d1.getTime()) / 86400000);
  const isPreOpening = ci < "2027-01-15";
  const isExtended = rawNights > 90;
  const nights = Math.max(1, Math.min(90, rawNights));
  let directNet = 0;
  let isFestive = false;
  let isPostCoverage = false;
  let minNights = 4;
  for (let i = 0; i < nights; i++) {
    const cur = new Date(d1.getTime() + i * 86400000).toISOString().slice(0, 10);
    const blk = findRateForIso(cur);
    if (!blk) {
      isPostCoverage = true;
      continue;
    }
    directNet += blk.price;
    if ((blk.minNights || 4) > minNights) minNights = blk.minNights || 4;
    if (blk.price >= 22000) isFestive = true;
  }
  const gst = Math.round(directNet * kb.markups.gst);
  const serviceCharge = Math.round(directNet * 0.10);
  const directTotal = directNet + gst + serviceCharge;
  const airbnbNet = Math.round(directNet * (1 + kb.markups.airbnb));
  const airbnbTotal = airbnbNet + Math.round(airbnbNet * (kb.markups.gst + 0.10));
  const savings = airbnbTotal - directTotal;
  const festiveMailto = `mailto:stay@aquia.ai?subject=${encodeURIComponent(`AQUIA Festive Stay Request — ${ci} to ${co}`)}`;
  return {
    rawNights,
    minNights,
    isPreOpening,
    isPostCoverage,
    isExtended,
    isFestive,
    nights,
    directNet,
    gst,
    serviceCharge,
    directTotal,
    airbnbTotal,
    savings,
    link: isFestive ? festiveMailto : buildGuestyDeepLink(ci, co, guests),
  };
}

function formatQuoteReply(ci: string, co: string): ChatMsg {
  const res = quoteStay(ci, co);
  if (res.isPreOpening) {
    return {
      role: "assistant",
      text: `Our next open 2027 check-in is January 15, 2027 — dates before Jan 15, 2027 (${ci}) are unavailable. Try any 2027–2029 dates from January 15, 2027 onward!`,
      ctaHref: buildGuestyDeepLink("2027-01-15", "2027-01-19", 10),
      ctaLabel: "Check Jan 15–19, 2027 Availability",
    };
  }
  if (res.rawNights < 1) {
    return {
      role: "assistant",
      text: `Please enter a check-out date after ${ci} so I can calculate your exact direct stay total.`,
    };
  }
  if (res.isPostCoverage) {
    return {
      role: "assistant",
      text: `Published rates currently cover January 15, 2027 through January 4, 2029. For ${ci} to ${co}, please contact our private concierge desk directly for custom 2029+ availability and pricing.`,
      ctaHref: `mailto:stay@aquia.ai?subject=${encodeURIComponent(`AQUIA Custom Rate Inquiry — ${ci} to ${co}`)}`,
      ctaLabel: "Request Custom 2029+ Quote",
    };
  }
  if (res.isExtended) {
    return {
      role: "assistant",
      text: `${ci} to ${co} (${res.rawNights} nights) qualifies as an extended estate residency. Please contact our private concierge desk directly for bespoke extended-stay terms and pricing.`,
      ctaHref: `mailto:stay@aquia.ai?subject=${encodeURIComponent(`AQUIA Extended Stay Request — ${ci} to ${co}`)}`,
      ctaLabel: "Request Extended Residency Quote",
    };
  }
  if (res.rawNights < res.minNights && !(res.isFestive && res.rawNights >= 5)) {
    return {
      role: "assistant",
      text: `${ci} to ${co} is ${res.rawNights} night${res.rawNights === 1 ? "" : "s"}, while the minimum stay for those dates is ${res.minNights} nights${res.isFestive ? " (flexible 5+ night Festive stays considered on direct concierge request)" : ""}. Try a ${res.minNights}+ night stay for an instant quote!`,
      internalHref: "/concierge",
      internalLabel: "Contact Concierge for Custom Stays",
    };
  }
  if (res.isFestive) {
    return {
      role: "assistant",
      text: `Festive Request to Book (${ci} to ${co}, ${res.nights} nights): Accommodation is $${res.directNet.toLocaleString()} + $${res.gst.toLocaleString()} (13% Anguilla GenST) + $${res.serviceCharge.toLocaleString()} (10% Service Charge) = $${res.directTotal.toLocaleString()} USD ($0 cleaning fee). Festive stays are arranged by private concierge contract (saving $${res.savings.toLocaleString()} vs. Airbnb).`,
      ctaHref: res.link,
      ctaLabel: `Request Festive Stay (${ci} → ${co})`,
    };
  }
  return {
    role: "assistant",
    text: `For ${ci} to ${co} (${res.nights} nights): Direct Accommodation is $${res.directNet.toLocaleString()} + $${res.gst.toLocaleString()} (13% Anguilla GenST) + $${res.serviceCharge.toLocaleString()} (10% Service Charge) = $${res.directTotal.toLocaleString()} USD ($0 cleaning fee). That saves you $${res.savings.toLocaleString()} USD compared to Airbnb (+18.34% markup).`,
    ctaHref: res.link,
    ctaLabel: `Book ${ci} → ${co} Direct`,
  };
}

function answerQuery(raw: string): ChatMsg {
  const q = raw.toLowerCase();

  // Parse cross-month ranges like "Dec 26 to Jan 3" or "March 10 to March 15, 2028"
  const crossRange = q.match(/(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(\d{1,2})(?:,?\s*(202[6-9]))?\s*(?:-|–|to)\s*(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(\d{1,2})(?:,?\s*(202[6-9]))?/i);
  if (crossRange) {
    const m1 = MONTHS[crossRange[1].toLowerCase()];
    const d1 = Number(crossRange[2]);
    const m2 = MONTHS[crossRange[4].toLowerCase()];
    const d2 = Number(crossRange[5]);
    let yr1: number;
    let yr2: number;
    if (crossRange[3] && crossRange[6]) {
      yr1 = Number(crossRange[3]);
      yr2 = Number(crossRange[6]);
    } else if (crossRange[6] && !crossRange[3]) {
      yr2 = Number(crossRange[6]);
      yr1 = m2 < m1 ? yr2 - 1 : yr2;
    } else {
      yr1 = Number(crossRange[3] || 2027);
      yr2 = m2 < m1 ? yr1 + 1 : yr1;
    }
    const pad = (n: number) => String(n).padStart(2, "0");
    return formatQuoteReply(`${yr1}-${pad(m1)}-${pad(d1)}`, `${yr2}-${pad(m2)}-${pad(d2)}`);
  }

  // Parse explicit month + day range like "March 10-15, 2027" or "Dec 18-25"
  const mRange = q.match(/(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+(\d{1,2})\s*(?:-|–|to)\s*(\d{1,2})(?:,?\s*(202[6-9]))?/i);
  if (mRange) {
    const mon = MONTHS[mRange[1].toLowerCase()];
    const dStart = Number(mRange[2]);
    const dEnd = Number(mRange[3]);
    const yr = Number(mRange[4] || 2027);
    const pad = (n: number) => String(n).padStart(2, "0");
    return formatQuoteReply(`${yr}-${pad(mon)}-${pad(dStart)}`, `${yr}-${pad(mon)}-${pad(dEnd)}`);
  }

  if (q.includes("christmas") || q.includes("soft-opening") || q.includes("festive") || q.includes("nye") || q.includes("jan")) {
    return {
      role: "assistant",
      text: `Direct Per-Night Rates (Save up to 17% vs. OTAs): Next open 2027 check-in is Jan 15, 2027 ($6,500/nt MLK Weekend, 3n min), Late Jan is $6,200/nt (4n min), High Winter is $8,500/nt, Low Season is from $5,800/nt, and Festive is split into Christmas (Dec 18–25) & New Year's (Dec 26–Jan 3) at $22,000/nt — Request to Book by private concierge contract (7n standard min; flexible 5+ nights on direct request; +13% GenST & +10% Service Charge). Complimentary daily continental breakfast + year-round pay-per-order in-house chef & fine-dining chef on request.`,
      ctaHref: "mailto:stay@aquia.ai?subject=AQUIA%20Festive%20Stay%20Request",
      ctaLabel: "Request Festive Stay (Concierge Contract)",
    };
  }

  if (q.includes("saving") || q.includes("airbnb") || q.includes("direct") || q.includes("price") || q.includes("rate")) {
    const feb = quoteStay("2027-02-01", "2027-02-06");
    return {
      role: "assistant",
      text: `Save up to 17% by booking direct at Aquia.ai (15.5% off Airbnb by card, 17.2% via Bank Wire) — avoiding OTA markups (Airbnb +18.34%, Booking.com +17.65%, Vrbo +13.64%). Per-night direct rates run from $5,800/nt (Low/Soft Opening) to $8,500/nt (High Winter) and $22,000/nt (Festive) +13% GenST & +10% Service Charge.`,
      ctaHref: feb.link,
      ctaLabel: "Lock In Direct Rate (Save up to 17%)",
    };
  }

  if (q.includes("breakfast") || q.includes("morning") || q.includes("meal")) {
    return {
      role: "assistant",
      text: `${kb.specs.breakfast}. We also offer 4 dining venues including our 14-seat oceanfront gazebo, 4th-floor rooftop sunset deck, and dedicated Charcoal Rotisserie & Gas BBQ Area, plus optional private chef lunch and dinner service.`,
      internalHref: "/concierge",
      internalLabel: "Plan Breakfast & Private Chef Dining",
    };
  }
  if (q.includes("gym") || q.includes("fitness") || q.includes("workout")) {
    return {
      role: "assistant",
      text: `AQUIA features a ${kb.specs.gym}, paired with our 2 Private Pools & Wellness Spa (1 outdoor heated oceanfront infinity pool + 1 indoor cold spa pool paired with a private sauna).`,
      internalHref: "/concierge",
      internalLabel: "Explore Wellness & Private Trainers",
    };
  }
  if (q.includes("cinema") || q.includes("arcade") || q.includes("pool table") || q.includes("billiard") || q.includes("game") || q.includes("living")) {
    return {
      role: "assistant",
      text: `Across 15,000 sq. ft., AQUIA offers ${kb.specs.livingRooms}, plus a private entertainment lounge with ${kb.specs.entertainment} and a ${kb.specs.rooftop}.`,
      internalHref: "/anguilla/7-bedroom-oceanfront-estate",
      internalLabel: "Tour AQUIA's 15,000 Sq. Ft. Estate",
    };
  }
  if (q.includes("rooftop") || q.includes("bar") || q.includes("bbq") || q.includes("grill") || q.includes("rotisserie")) {
    return {
      role: "assistant",
      text: `AQUIA includes a ${kb.specs.rooftop} and ${kb.specs.grillAndDining} — plus ${kb.specs.breakfast}.`,
      internalHref: "/anguilla/dining-beaches-concierge",
      internalLabel: "Explore Dining & Rooftop Spaces",
    };
  }
  if (q.includes("pool") || q.includes("heated") || q.includes("swim") || q.includes("indoor")) {
    return {
      role: "assistant",
      text: `AQUIA features ${kb.specs.pools} — giving guests year-round swimming in both the private indoor pool and the oceanfront outdoor heated infinity pool.`,
      internalHref: "/concierge",
      internalLabel: "Design Your Stay & Poolside Setup",
    };
  }

  if (q.includes("pet") || q.includes("dog") || q.includes("cat") || q.includes("animal")) {
    return {
      role: "assistant",
      text: `${kb.specs.petPolicy} Please note your pet details in our Pre-Arrival Concierge brief so our estate team can prepare for your arrival.`,
      internalHref: "/concierge",
      internalLabel: "Submit Pet Approval & Arrival Brief",
    };
  }

  if (q.includes("bedroom") || q.includes("dining") || q.includes("layout") || q.includes("suite") || q.includes("spa") || q.includes("cinema") || q.includes("guest") || q.includes("sleep")) {
    return {
      role: "assistant",
      text: `AQUIA features ${kb.specs.bedType} and ${kb.specs.bathrooms} baths (sleeps ${kb.specs.maxGuests}), plus 4 dining venues (${kb.specs.diningVenues.join(", ")}), ${kb.specs.amenities}. Policies: ${kb.specs.policies}.`,
      internalHref: "/concierge",
      internalLabel: "Design Your Stay & Dining",
    };
  }

  if (q.includes("sxm") || q.includes("shuttle") || q.includes("axa") || q.includes("transfer") || q.includes("jet") || q.includes("airport")) {
    return {
      role: "assistant",
      text: `${kb.specs.transfers}. Our concierge coordinates tarmac/FBO meet-and-greet, luggage transfer, and private SUVs straight to West End.`,
      internalHref: "/concierge",
      internalLabel: "Pre-Book VIP Transfers",
    };
  }

  if (q.includes("broker") || q.includes("advisor") || q.includes("trade") || q.includes("commission") || q.includes("agent")) {
    return {
      role: "assistant",
      text: `We welcome luxury travel advisors & villa brokers with 10% advisor commission included inside published aquia.ai parity rates across all 27 seasonal windows (2027–2029) plus instant PDF rate sheets & CSV downloads.`,
      internalHref: "/trade",
      internalLabel: "Open Broker & Trade Portal",
    };
  }

  return {
    role: "assistant",
    text: `I can quote exact Direct Accommodation + 13% GenST + 10% Service Charge rates for any 2027–2029 dates (try "March 10-15, 2027"), calculate your savings vs. Airbnb, explain our 7 bedrooms (6 Super-King suites + 1 private single bedroom, sleeps 13), share our pet policy, or coordinate SXM→AXA VIP sea shuttles.`,
    internalHref: "/concierge",
    internalLabel: "Open Pre-Arrival Concierge",
  };
}

export default function AquiaConciergeWidget() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Welcome to AQUIA Anguilla. Ask me for live 2027–2029 per-night direct rates (save up to 17% vs. OTAs), our 7-bedroom layout (6 Super-King suites + 1 single, sleeps 13), our 2-minute walk to a quiet white-sand beach, our pet policy, or SXM→AXA VIP sea shuttles.",
    },
  ]);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = answerQuery(trimmed);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, reply]);
    setInput("");
  };

  return (
    <div
      className={`hidden md:block no-print fixed bottom-5 right-5 z-50 transition-all duration-300 ${
        visible || open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      {open && (
        <div
          data-testid="aquia-concierge-drawer"
          className="mb-3 w-[350px] sm:w-[390px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#0F131A] border border-[#D4B475]/50 shadow-2xl overflow-hidden flex flex-col"
        >
          <div className="bg-[#0B0D10] px-4 py-3 border-b border-[#D4B475]/30 flex items-center justify-between">
            <div>
              <div className="font-serif tracking-[0.2em] text-sm text-[#D4B475]">AQUIA CONCIERGE</div>
              <div className="text-[11px] text-[#A6A095]">24/7 Estate Specialist &bull; Direct Rate Desk</div>
            </div>
            <button type="button" aria-label="Close AQUIA Concierge" onClick={() => setOpen(false)} className="text-[#C9C1B4] hover:text-white text-lg px-2">
              &times;
            </button>
          </div>

          <div className="p-3.5 space-y-3 max-h-[340px] overflow-y-auto text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div className={`px-3.5 py-2.5 rounded-xl max-w-[92%] ${m.role === "user" ? "bg-[#D4B475] text-[#0B0D10] font-medium" : "bg-[#181E29] text-[#F5F1E8] border border-white/10"}`}>
                  {m.text}
                </div>
                {m.ctaHref && (
                  <a href={m.ctaHref} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block px-3 py-1.5 rounded-lg bg-[#D4B475] text-[#0B0D10] font-bold text-[11px] uppercase tracking-wider">
                    {m.ctaLabel} &rarr;
                  </a>
                )}
                {m.internalHref && (
                  <Link href={m.internalHref} onClick={() => setOpen(false)} className="mt-1.5 inline-block px-3 py-1.5 rounded-lg bg-[#1A202C] border border-[#D4B475]/50 text-[#D4B475] font-bold text-[11px] uppercase tracking-wider">
                    {m.internalLabel} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => send(chip)}
                className="text-[10.5px] px-2.5 py-1 rounded-full bg-[#181E29] border border-[#D4B475]/35 text-[#E8D5A8] hover:bg-[#D4B475] hover:text-[#0B0D10] transition"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-2.5 border-t border-white/10 flex gap-2 bg-[#0B0D10]"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Ask e.g. "March 10-15, 2027"'
              className="flex-1 rounded-lg bg-[#151A23] border border-white/15 px-3 py-2 text-xs text-white placeholder:text-[#7E786E]"
            />
            <button type="submit" className="px-3.5 py-2 rounded-lg bg-[#D4B475] text-[#0B0D10] text-xs font-bold uppercase tracking-wider">
              Ask
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        data-testid="aquia-concierge-trigger"
        onClick={() => setOpen((v) => !v)}
        className="px-4 py-3 rounded-full bg-[#0B0D10] border border-[#D4B475] text-[#D4B475] shadow-xl hover:bg-[#D4B475] hover:text-[#0B0D10] transition text-xs font-bold uppercase tracking-[0.16em]"
      >
        {open ? "Close Concierge" : "AQUIA Concierge"}
      </button>
    </div>
  );
}
