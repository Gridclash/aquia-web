import type { Metadata } from "next";
import Link from "next/link";
import BrokerCalculator from "@/components/BrokerCalculator";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Broker & Travel Advisor Trade Portal | AQUIA Anguilla",
  description:
    "Official B2B trade portal for AQUIA West End Anguilla (Vastward Ltd). Broker commission calculator, 2027–2029 seasonal rates, and full estate dossier.",
  alternates: {
    canonical: "/trade",
  },
  openGraph: {
    title: "AQUIA Anguilla — Luxury Broker & Travel Advisor Trade Portal",
    description: "7 bedrooms (6 Super-King en-suites + 1 private single bedroom), Sleeps 13, West End Oceanfront. 10% vetted advisor commission included in published parity rates.",
    url: "https://aquia.ai/trade",
    images: ["/og/default.png"],
  },
};

export default function TradePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AQUIA Home", item: SITE.domain },
      { "@type": "ListItem", position: 2, name: "Trade & Broker Portal", item: `${SITE.domain}/trade` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0B0D10] text-[#F5F1E8] pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="border-b border-[#D4B475]/25 bg-[#0B0D10]/95 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="font-serif tracking-[0.28em] text-xl text-[#D4B475]">AQUIA</Link>
          <div className="flex items-center gap-3 sm:gap-5 text-xs uppercase tracking-widest text-[#C9C1B4]">
            <Link href="/" className="hidden sm:inline hover:text-[#D4B475]">Estate</Link>
            <Link href="/welcome/" className="hidden sm:inline hover:text-[#D4B475]">Compendium</Link>
            <Link href="/concierge/" className="hover:text-[#D4B475]">Concierge</Link>
            <a href={`mailto:${SITE.conciergeEmail}`} className="px-3 py-1.5 rounded bg-[#D4B475] text-[#0B0D10] font-bold whitespace-nowrap">Trade Desk</a>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 pt-10 space-y-10">
        <section className="rounded-2xl border border-[#D4B475]/50 bg-gradient-to-br from-[#1C1710] via-[#12161E] to-[#0E1218] p-6 md:p-8">
          <div className="inline-block px-3 py-1 rounded-full bg-[#D4B475] text-[#0B0D10] text-[11px] uppercase tracking-[0.2em] font-bold">
            10% Advisor Commission Included (Full Rate Parity) &bull; First Check-In Jan 15, 2027
          </div>
          <h1 className="text-3xl md:text-5xl font-serif mt-3">AQUIA Anguilla — Luxury Broker &amp; Advisor Portal</h1>
          <p className="text-[#CFC7BA] mt-3 max-w-3xl text-sm md:text-base">
            <strong>AQUIA Anguilla — Operated by Vastward Ltd</strong> (strictly non-exclusive). Vetted travel advisors &amp; luxury brokers earn <strong>10% commission included inside our published aquia.ai rates</strong> — guaranteeing full rate parity so your client sees the exact same price when researching AQUIA online (optional 15%–20% agency gross-up agreements also supported). Rates are per-night Accommodation (+13% Anguilla GenST, +10% Service Charge, $0 cleaning fee). Festive (Dec 18–Jan 3) is <strong>Request to Book</strong> by concierge contract.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="rounded-xl bg-[#0B0D10]/80 border border-[#D4B475]/40 p-4">
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">January Opening (Jan 15–31)</div>
              <div className="text-2xl font-serif text-white mt-1">$6,200–$6,500 <span className="text-xs text-[#A6A095]">/ nt Published (3n–4n min · 10% comm incl.)</span></div>
              <div className="text-xs text-[#D4B475] font-semibold mt-1">All-In Direct: $7,626–$7,995/nt (+23%)</div>
            </div>
            <div className="rounded-xl bg-[#0B0D10]/80 border border-[#D4B475]/40 p-4">
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">High Winter (2027 &amp; 2028)</div>
              <div className="text-2xl font-serif text-white mt-1">$8,500 <span className="text-xs text-[#A6A095]">/ nt Published (4n–5n min · 10% comm incl.)</span></div>
              <div className="text-xs text-[#D4B475] font-semibold mt-1">All-In Direct: $10,455/nt (+23%)</div>
            </div>
            <div className="rounded-xl bg-[#0B0D10]/80 border border-[#D4B475]/40 p-4">
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">Festive: Xmas (Dec 18–26) &amp; NYE (Dec 26–Jan 3)</div>
              <div className="text-2xl font-serif text-white mt-1">$22,000 <span className="text-xs text-[#A6A095]">/ nt Published (7n std · 5n+ on request)</span></div>
              <div className="text-xs text-[#D4B475] font-semibold mt-1">All-In Direct: $27,060/nt (+23%)</div>
            </div>
          </div>
          <div className="mt-5 rounded-xl border border-[#D4B475]/40 bg-[#0B0D10]/90 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#D4B475] font-semibold">Direct USD Bank Wire Privilege (Extra 2% Off Direct Accommodation)</div>
              <p className="text-xs text-[#CFC7BA] mt-1">
                Settle direct &amp; trade stays by USD bank wire via <strong>Vastward Ltd</strong> with zero credit-card surcharge and an extra 2% privilege on direct accommodation rates.
              </p>
            </div>
            <a href={`mailto:${SITE.conciergeEmail}?subject=AQUIA%20Trade%20Wire%20%26%20Founding%20Fill%20Hold`} className="shrink-0 px-4 py-2 rounded-lg bg-[#D4B475] text-[#0B0D10] text-xs font-bold uppercase tracking-wider text-center">
              Request Wire Invoice
            </a>
          </div>
        </section>

        <BrokerCalculator />

        <section className="rounded-xl border border-white/10 bg-[#12161E] p-6">
          <div className="text-xs uppercase tracking-[0.2em] text-[#D4B475]">1-Click B2B Asset Downloads</div>
          <h2 className="text-2xl font-serif mt-1 mb-4">Verified Trade Rate Sheet, CSV &amp; 27-Photo Kit</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/downloads/aquia_trade_rate_sheet_2027_2028.pdf"
              download
              className="block rounded-xl border border-[#D4B475]/40 bg-[#181D27] p-5 hover:border-[#D4B475] transition"
            >
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">PDF Brochure</div>
              <div className="font-serif text-lg text-white mt-1">2027–2028 Trade Rate Sheet</div>
              <div className="text-xs text-[#A6A095] mt-2">Download print-ready 2-page PDF &rarr;</div>
            </a>
            <a
              href="/downloads/aquia_trade_rates_full.csv"
              download
              className="block rounded-xl border border-white/15 bg-[#181D27] p-5 hover:border-[#D4B475] transition"
            >
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">CSV Data</div>
              <div className="font-serif text-lg text-white mt-1">27-Window Published Parity CSV</div>
              <div className="text-xs text-[#A6A095] mt-2">Import into agency CRM / ERP &rarr;</div>
            </a>
            <a
              href="/downloads/curated_photo_manifest.json"
              download
              className="block rounded-xl border border-white/15 bg-[#181D27] p-5 hover:border-[#D4B475] transition"
            >
              <div className="text-xs uppercase tracking-widest text-[#D4B475]">Photo Manifest</div>
              <div className="font-serif text-lg text-white mt-1">27 Verified High-Res Photos</div>
              <div className="text-xs text-[#A6A095] mt-2">Download JSON image manifest &rarr;</div>
            </a>
          </div>
        </section>

        <section className="rounded-xl border border-[#D4B475]/40 bg-[#12161E] p-6 space-y-4 text-sm text-[#CFC7BA]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#D4B475]">Family Office &amp; Principal Approval Brief</div>
              <h3 className="font-serif text-xl text-white mt-1">1-Email Executive Sign-Off &amp; White-Label Advisor Proposals</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/dossier/?advisor=1"
                className="px-4 py-2 rounded-lg bg-[#D4B475] text-[#0B0D10] text-xs font-bold uppercase tracking-wider hover:bg-[#e5c98e]"
              >
                Open White-Label Advisor Dossier &rarr;
              </Link>
              <Link
                href="/anguilla/st-barths-villa-alternative/"
                className="px-4 py-2 rounded-lg border border-[#D4B475]/40 text-[#D4B475] text-xs font-bold uppercase tracking-wider hover:bg-[#D4B475]/10"
              >
                St. Barths Overflow Desk
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="rounded-lg bg-[#181D27] border border-white/10 p-4">
              <div className="text-xs uppercase tracking-wider text-[#D4B475]">Aviation &amp; Discretion</div>
              <p className="mt-1.5 text-xs leading-relaxed">
                15-min tarmac-to-villa arrival from AXA (Clayton J. Lloyd FBO) or 25-min VIP sea shuttle from SXM (Atlantic Aviation / Arrindell). Mutual UHNW NDA available on request.
              </p>
            </div>
            <div className="rounded-lg bg-[#181D27] border border-white/10 p-4">
              <div className="text-xs uppercase tracking-wider text-[#D4B475]">Wire-Fraud Callback Protocol</div>
              <p className="mt-1.5 text-xs leading-relaxed">
                Direct USD bank wires receive a 2% accommodation privilege. Mandatory live voice verification at {SITE.conciergePhone} with Vastward Ltd prior to any wire release.
              </p>
            </div>
            <div className="rounded-lg bg-[#181D27] border border-white/10 p-4">
              <div className="text-xs uppercase tracking-wider text-[#D4B475]">Zero Rate Undercutting</div>
              <p className="mt-1.5 text-xs leading-relaxed">
                Advisor-mode dossier links remove all &ldquo;book direct&rdquo; comparison banners and quote published parity rates (10% advisor commission included) or optional 15%&ndash;20% agency gross-up.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#12161E] p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#CFC7BA]">
          <div>
            <h3 className="font-serif text-xl text-[#D4B475] mb-2">Vastward Ltd B2B Fact Sheet</h3>
            <ul className="space-y-1.5">
              <li>&bull; <strong>Property:</strong> AQUIA | The Arch 2640, West End, Anguilla</li>
              <li>&bull; <strong>Accommodations:</strong> 6 Super-King En-Suites + 1 Private Single Bedroom, 9.5 Baths, Sleeps 13, 15,000 sq ft</li>
              <li>&bull; <strong>Inclusions &amp; Dining:</strong> Complimentary daily continental breakfast (croissants, pastries &amp; coffee), dedicated 5-star concierge, year-round in-house chef (pay-per-order house menu, room service, kids menu &amp; drinks ordered via in-room tablets or staff), fine-dining gastronomic chef on request, 2 private pools (heated outdoor infinity pool + indoor cold spa pool) &amp; sauna, Couples Massage Suite, gym with Pilates Reformer, cinema, arcade, bar, pool table, 4th-floor rooftop sunset deck &amp; 14-seat oceanfront dining gazebo.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-xl text-[#D4B475] mb-2">Commercial &amp; Booking Terms</h3>
            <ul className="space-y-1.5">
              <li>&bull; <strong>Exclusivity:</strong> Strictly Non-Exclusive</li>
              <li>&bull; <strong>Taxes &amp; Fees:</strong> +13% Anguilla GenST &amp; +10% Service Charge (23% non-compounding) | $0 Cleaning Fee | $3,000 Refundable Deposit (3 days pre-check-in)</li>
              <li>&bull; <strong>Pets &amp; Policies:</strong> Pets allowed on request with prior approval | Festive (Dec 18–Jan 4) Request to Book | Strict 60-Day Cancellation (Direct/Trade) | Direct Desk: {SITE.conciergeEmail}</li>
            </ul>
          </div>
        </section>
      </div>
    
        {/* 5-Star Smart-Estate Pillars */}
        <div className="mt-10 rounded-2xl border border-[#C6A25A]/30 bg-[#0D1A2B]/80 p-6 md:p-8 text-left">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C6A25A] mb-2">5-Star Smart-Estate Standard</p>
          <h3 className="font-serif text-2xl text-[#F7F4EE] mb-4">Resort Technology, Gastronomy &amp; Coastal Experiences</h3>
          <ul className="grid gap-3 md:grid-cols-2 text-sm text-[#D7D2C8]">
            <li>&bull; <strong>In-Room Smart Control &amp; Room-Service Tablets:</strong> Dedicated custom tablet in every room for lighting, AC, motorized shades, audio, and one-tap room service, dining, boutique &amp; 5-star concierge ordering.</li>
            <li>&bull; <strong>14 Sonos Multi-Room Sound Zones:</strong> Seamless Spotify &amp; Apple Music audio across the 4-level main residence, 2-level amenities building, pools &amp; 4th-floor rooftop bar.</li>
            <li>&bull; <strong>360&deg; Panoramic Ocean Views &amp; Luxury Finishes:</strong> Sunrise-to-sunset West End / Anguilla Arch vistas, state-of-the-art gourmet appliances, Japanese smart bidet toilets (washlets), and resort-caliber luxury bedding &amp; fine linens.</li>
            <li>&bull; <strong>5-Star Concierge, Private Chef &amp; In-Villa Spa:</strong> Complimentary daily breakfast included, Private Chef services on request, in-villa massage &amp; beauty treatments in our Couples Massage Suite, plus direct coastal snorkeling &amp; fishing and private boat charters.</li>
          </ul>
        </div>

</main>
  );
}
