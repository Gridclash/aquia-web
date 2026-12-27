import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "St. Barths Luxury Villa Alternative in Anguilla | AQUIA Anguilla",
  description:
    "25 minutes by private boat or 8 minutes by Tradewind flight from St. Barths: 15,000 sq. ft. 7-bedroom oceanfront estate in West End, Anguilla with 2-minute beach walk, cinema, spa & 10% advisor parity.",
  alternates: {
    canonical: "/anguilla/st-barths-villa-alternative/",
  },
  openGraph: {
    title: "St. Barths Overflow & Split-Week Villa Alternative — AQUIA Anguilla",
    description:
      "When St. Barths is sold out for Festive, Bucket Regatta, or Presidents' Week: 15,000 sq. ft., 7 bedrooms, heated infinity pool, spa & cinema 25 minutes across the channel.",
    url: "https://aquia.ai/anguilla/st-barths-villa-alternative/",
    images: ["/og/default.png"],
  },
};

export default function StBarthsAlternativePage() {
  return (
    <EditorialLayout
      slug="st-barths-villa-alternative"
      eyebrow="St. Barths Overflow Desk • 25 Min by Boat / 8 Min by Air"
      title="The St. Barths Alternative: Twice the Space Across the Channel in Anguilla"
      intro="When St. Barths 6–7 bedroom villas are sold out or priced at $35,000–$50,000/night for Festive, Bucket Regatta, Les Voiles, or Presidents' Week, AQUIA Anguilla delivers 15,000 sq. ft. on a private oceanfront point — 25 minutes by private yacht/boat or 8 minutes by charter hop from SBH — with calm white-sand beaches and 10% vetted advisor commission included in published parity rates."
      heroImage={SITE.photos.infinityHorizon}
      ctaCheckIn="2027-02-13"
      ctaCheckOut="2027-02-20"
      ctaLabel="Check St. Barths Overflow & Split-Week Availability"
      faqs={[
        {
          q: "How fast is the transfer between St. Barths (SBH) and AQUIA Anguilla?",
          a: "Roughly 8 minutes by private charter flight into Clayton J. Lloyd International Airport (AXA) or 25–40 minutes by private speedboat/yacht tender from Gustavia to Blowing Point or Rendezvous Bay, followed by a 10–15 minute SUV transfer to AQUIA in West End.",
        },
        {
          q: "How does AQUIA compare to a 7-bedroom villa in St. Barths on space and amenities?",
          a: "AQUIA spans 15,000 sq. ft. across 7 bedrooms (6 Super-King en-suite suites + 1 private single bedroom, sleeps 13) and 9.5 bathrooms, with a heated outdoor infinity pool, indoor cold spa pool, separate hot tub, Finnish sauna, Couples Massage Suite, Technogym + Pilates Reformer, tiered private cinema, arcade, and 14-seat oceanfront gazebo — typically at half the nightly rate of comparable St. Barths estates.",
        },
        {
          q: "What beaches are closest to AQUIA compared to St. Barths?",
          a: "AQUIA sits a 2-minute walk from a quiet, uncrowded white-sand beach and a couple minutes' drive from award-winning Rendezvous Bay, Meads Bay, and Shoal Bay West — offering long, flat, calm swimming bays without St. Barths hillside traffic or parking constraints.",
        },
        {
          q: "Is advisor commission protected on St. Barths overflow placements?",
          a: "Yes. Vetted travel advisors and yacht brokers receive 10% commission included inside AQUIA's published aquia.ai parity rates (so clients never see a lower rate online), with optional 15%–20% agency gross-up modes available on request.",
        },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/35 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">1. Seamless Channel Hop</h2>
          <p className="mt-2">
            Direct private jet arrivals into AXA (Clayton J. Lloyd FBO) or SXM (Atlantic Aviation / Arrindell Aviation) — or combine 4 nights in Gustavia with 5–7 private oceanfront nights at AQUIA.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">2. 15,000 sq. ft. Resort-Grade Privacy</h2>
          <p className="mt-2">
            Heated infinity pool, indoor cold spa pool, hot tub, sauna, Couples Massage Suite, Technogym, tiered cinema, arcade, complimentary daily continental breakfast, and year-round pay-per-order in-house chef.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">3. Zero Rate Undercutting</h2>
          <p className="mt-2">
            Published direct rates from $5,800–$22,000/nt (+13% GenST &amp; +10% Service Charge, $0 cleaning fee) with 10% vetted advisor commission included at full rate parity.
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-white/10 bg-[#131720] p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-4">AQUIA Anguilla vs. St. Barths Peak 7-BR Villas</h2>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-[#F5F1E8]">
              <th className="py-2 pr-4">Dimension</th>
              <th className="py-2 pr-4 text-[#D4B475]">AQUIA Anguilla (West End)</th>
              <th className="py-2">Typical St. Barths 6–7 BR Peak Villa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="py-3 pr-4 font-semibold text-white">Estate Footprint</td>
              <td className="py-3 pr-4">15,000 sq. ft. private oceanfront point</td>
              <td className="py-3">5,000–8,500 sq. ft. hillside plot</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold text-white">Beach Access</td>
              <td className="py-3 pr-4">2-min walk to quiet white-sand beach; couple mins to Rendezvous &amp; Meads Bay</td>
              <td className="py-3">Steep drives &amp; limited beach parking</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold text-white">Private Wellness &amp; Cinema</td>
              <td className="py-3 pr-4">Infinity pool + indoor cold spa pool + hot tub + sauna + cinema + gym</td>
              <td className="py-3">Rarely all under one roof</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold text-white">High Winter / Festive Rate</td>
              <td className="py-3 pr-4">$7,500–$8,500/nt Winter &bull; $22,000/nt Festive</td>
              <td className="py-3">$15,000–$25,000/nt Winter &bull; $35,000–$55,000/nt Festive</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold text-white">Advisor Commission</td>
              <td className="py-3 pr-4">10% included in published parity rates</td>
              <td className="py-3">Often 10% net or non-parity</td>
            </tr>
          </tbody>
        </table>
      </section>
    </EditorialLayout>
  );
}
