import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Getting to AQUIA Anguilla (Complimentary Daily Breakfast Included • 4 Living Rooms • 2 Pools & Sauna • Cinema/Arcade/Bar • Rooftop Bar • Charcoal Rotisserie & Gas BBQ): Private Jets (AXA) & SXM VIP Sea Shuttles",
  description:
    "Complete luxury arrival guide to West End Anguilla: direct private aviation into AXA, scheduled flights from Miami/San Juan, and 25-minute SXM-to-Anguilla VIP boat transfers.",
  openGraph: {
    title: "Getting to AQUIA Anguilla — AXA Private Aviation & SXM Sea Shuttles",
    description: "Effortless private jet & VIP boat transfer logistics to West End, Anguilla.",
    images: ["/og/default.png"],
  },
};

export default function GettingHerePage() {
  return (
    <EditorialLayout
      slug="getting-here-sxm-to-axa"
      eyebrow="Luxury Arrival Logistics • AXA & SXM"
      title="Getting to AQUIA: Private Aviation (AXA) & SXM VIP Transfers"
      intro="Reaching West End, Anguilla from New York, Miami, Boston, or London is effortless. Our concierge coordinates every tarmac meet-and-greet, customs fast-track, private speedboat crossing, and SUV transfer directly to AQUIA's front doors."
      heroImage={SITE.photos.infinityHorizon}
      ctaCheckIn="2027-02-01"
      ctaCheckOut="2027-02-06"
      ctaLabel="Plan Your Seamless Arrival to AQUIA West End"
      faqs={[
        { q: "How far is AQUIA from Blowing Point Ferry Terminal and AXA Airport?", a: "AQUIA sits in Anguilla's prestigious West End, roughly 10–15 minutes from Blowing Point VIP sea terminal and 15–20 minutes from Clayton J. Lloyd International Airport (AXA)." },
        { q: "Which SXM-to-Anguilla VIP sea shuttle operators do you recommend?", a: "Our concierge arranges private or semi-private 25-minute crossings directly from Princess Juliana Airport (SXM) dock with Calypso Charters, Funtime Charters, or GB Express." },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/30 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">1. Private Jet Direct to AXA</h2>
          <p className="mt-2">Fly directly into Clayton J. Lloyd International Airport (AXA) via Lloyd&apos;s Aviation FBO or private Pilatus PC-12 charter from San Juan (SJU) with Tradewind Aviation.</p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">2. Heavy Jet / Commercial to SXM</h2>
          <p className="mt-2">Arrive at Princess Juliana (SXM) via ExecuJet, Arrindell Aviation, or major US/EU airlines, then step directly onto a 25-minute private VIP boat to Blowing Point.</p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">3. St. Barth Yacht Split-Week</h2>
          <p className="mt-2">Cruising St. Barth or the Leeward Islands? Anchor off Rendezvous or Meads Bay and extend your charter with 5–7 nights ashore at AQUIA.</p>
        </div>
      </div>
    </EditorialLayout>
  );
}
