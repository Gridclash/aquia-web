import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "St. Barths to Anguilla Yacht Charter Split-Week Villa | AQUIA",
  description:
    "Pair your St. Barths superyacht charter with 4–7 nights ashore at AQUIA in West End, Anguilla — minutes from Rendezvous Bay & Meads Bay anchorages. 7 BR, 9.5 BA, sleeps 13, 15,000 sq. ft.",
  keywords: [
    "St Barths to Anguilla yacht villa",
    "superyacht split week villa Anguilla",
    "Rendezvous Bay yacht anchorage villa",
    "Meads Bay yacht tender villa Anguilla",
    "Leeward Islands yacht charter shore estate",
    "AQUIA Anguilla yacht concierge",
  ],
  alternates: {
    canonical: "/anguilla/st-barths-to-anguilla-yacht-villa",
  },
  openGraph: {
    title: "St. Barths to Anguilla Yacht Split-Week Estate — AQUIA",
    description:
      "Seamless superyacht-to-villa split-week in West End, Anguilla: minutes from Rendezvous Bay & Meads Bay anchorages, 7 BR sleeping 13, private spa, cinema & 14-seat gazebo.",
    url: "https://aquia.ai/anguilla/st-barths-to-anguilla-yacht-villa",
    type: "article",
    images: ["/og/default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "St. Barths to Anguilla Yacht Charter Split-Week Villa | AQUIA",
    description:
      "Transition from St. Barths superyacht decks to 15,000 sq. ft. of private West End oceanfront living minutes from Rendezvous Bay & Meads Bay.",
    images: ["/og/default.png"],
  },
};

export default function StBarthsToAnguillaYachtPage() {
  return (
    <EditorialLayout
      slug="st-barths-to-anguilla-yacht-villa"
      eyebrow="Leeward Islands Yacht Split-Week • Rendezvous & Meads Bay Anchorages"
      title="St. Barths to Anguilla: The Ultimate Superyacht Split-Week Estate"
      intro="A 12-guest superyacht charter around St. Barths delivers unmatched energy — and a 4- to 7-night ashore finale at AQUIA in West End, Anguilla delivers space, stillness, and uncrowded turquoise bays. Cruise across the Anguilla Channel in under 90 minutes, drop anchor off Rendezvous Bay or Meads Bay, and step ashore to 15,000 sq. ft. of private oceanfront living."
      heroImage={SITE.photos.sunDeck}
      ctaCheckIn="2027-02-12"
      ctaCheckOut="2027-02-17"
      ctaLabel="Coordinate Your Yacht Split-Week Direct with AQUIA Concierge (Save up to 17%)"
      faqs={[
        {
          q: "How long is the yacht crossing from St. Barths (Gustavia) to West End, Anguilla?",
          a: "Depending on vessel speed and sea state, cruising from Gustavia, St. Barths to Anguilla's West End anchorages at Rendezvous Bay or Meads Bay takes roughly 60 to 90 minutes — making a St. Barths + Anguilla split-week effortless.",
        },
        {
          q: "Where do yachts anchor near AQUIA and how do guests transfer ashore?",
          a: "Superyachts and day charters routinely anchor off Rendezvous Bay and Meads Bay (both a couple minutes' drive from AQUIA) after clearing Anguilla customs at Road Bay or Blowing Point. Our concierge coordinates tender landings, luggage transfer, and private SUV pickup directly to The Arch 2640.",
        },
        {
          q: "Why does AQUIA fit a standard 12-guest superyacht charter party?",
          a: "Standard commercial superyachts carry up to 12 guests across 5–6 cabins. AQUIA mirrors and expands that layout with 7 bedrooms (6 Super-King en-suites + 1 private single bedroom for a nanny, PA, or solo guest) and 9.5 bathrooms for up to 13 guests across 15,000 sq. ft.",
        },
        {
          q: "Can AQUIA's concierge work directly with our yacht broker, captain, or purser?",
          a: "Yes. Vastward Ltd works directly with yacht brokers, captains, and family offices via stay@aquia.ai or +1 786-622-9479 to coordinate provisioning, fine-dining chef handoffs, shore excursions, and direct USD bank wire settlement (saving up to 17.2% vs. Airbnb).",
        },
        {
          q: "What amenities do charter guests appreciate most after a week at sea?",
          a: "Full-size 15,000 sq. ft. living space, a heated infinity pool, an indoor cold spa pool, Scandinavian sauna, separate hot tub, Couples Massage Suite, Technogym with Pilates Reformer, tiered cinema, 14-seat oceanfront gazebo, and a 4th-floor rooftop deck overlooking passing yachts.",
        },
      ]}
    >
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/35 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">1. Cruise from Gustavia to West End</h2>
          <p className="mt-2 leading-relaxed">
            Depart St. Barths after lunch and arrive off Anguilla&apos;s West End by mid-afternoon. Clear yacht customs at Road Bay (Sandy Ground) or passenger transfers at Blowing Point while our concierge readies your suites and chilled welcome pours.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">2. Anchor off Rendezvous or Meads Bay</h2>
          <p className="mt-2 leading-relaxed">
            Both Rendezvous Bay and Meads Bay sit just a couple minutes&apos; drive from AQUIA, allowing your tender to drop guests ashore effortlessly — or keeping a day yacht on standby for Prickly Pear and Sandy Island runs.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">3. Stretch Out Across 15,000 Sq. Ft.</h2>
          <p className="mt-2 leading-relaxed">
            Trade compact staterooms for 6 Super-King en-suites + 1 private single bedroom, a full thermal spa circuit, Technogym + Pilates Reformer, tiered cinema, and sunset dinners in the 14-seat oceanfront gazebo.
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-[#131720] border border-white/10 p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-4">Sample 10-Night St. Barths + AQUIA Split-Week Itinerary</h2>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-[#D4B475]">
              <th className="py-2.5 pr-4">Days</th>
              <th className="py-2.5 pr-4">Base</th>
              <th className="py-2.5">Highlights</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Days 1–5</td>
              <td className="py-3 pr-4">St. Barths (Yacht Charter)</td>
              <td className="py-3">Gustavia harbor, Colombier &amp; Gouverneur anchorages, Nikki Beach &amp; Shellona</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Day 6</td>
              <td className="py-3 pr-4">Channel Crossing → AQUIA</td>
              <td className="py-3">Morning sail across the Anguilla Channel, Rendezvous Bay swim, afternoon check-in at AQUIA</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Days 7–10</td>
              <td className="py-3 pr-4">AQUIA West End, Anguilla</td>
              <td className="py-3">2-min quiet beach walks, Meads Bay dining, private spa &amp; cinema nights, 14-seat gazebo chef feast, direct AXA jet departure</td>
            </tr>
          </tbody>
        </table>
      </section>
    </EditorialLayout>
  );
}
