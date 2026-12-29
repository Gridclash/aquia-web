import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Private Jet Villa in Anguilla (15 Min from AXA FBO) | AQUIA",
  description:
    "Land at Clayton J. Lloyd International Airport (AXA) FBO and arrive at AQUIA in 15 minutes — a discreet, NDA-ready 15,000 sq. ft. 7-BR private oceanfront point estate in West End, Anguilla.",
  keywords: [
    "private jet villa Anguilla AXA",
    "Clayton J Lloyd Airport luxury villa",
    "NDA discreet luxury villa Caribbean",
    "celebrity privacy estate Anguilla",
    "West End Anguilla private aviation villa",
    "AQUIA Anguilla private jet concierge",
  ],
  alternates: {
    canonical: "/anguilla/private-jet-axa-villa-anguilla",
  },
  openGraph: {
    title: "Private Jet Villa 15 Minutes from AXA FBO — AQUIA Anguilla",
    description:
      "Tarmac-to-estate in 15 minutes from Clayton J. Lloyd Airport (AXA). Discreet 15,000 sq. ft. 7-BR private oceanfront point estate with NDA concierge contracts & USD wire settlement.",
    url: "https://aquia.ai/anguilla/private-jet-axa-villa-anguilla",
    type: "article",
    images: ["/og/default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Jet Villa in Anguilla (15 Min from AXA FBO) | AQUIA",
    description:
      "15-minute private transfer from AXA FBO to AQUIA's 7-BR West End private oceanfront point estate. Full discretion, NDA contracts & direct booking savings.",
    images: ["/og/default.png"],
  },
};

export default function PrivateJetAxaVillaPage() {
  return (
    <EditorialLayout
      slug="private-jet-axa-villa-anguilla"
      eyebrow="Private Aviation & Total Discretion • 15 Min from AXA FBO"
      title="Tarmac to Private Oceanfront Point: 15 Minutes from AXA FBO"
      intro="For principals, family offices, founders, and public figures flying into Anguilla, privacy begins the moment the cabin door opens. AQUIA sits roughly 15 minutes from Clayton J. Lloyd International Airport (AXA) FBO on a secluded private oceanfront point in West End — offering zero resort lobbies, zero shared amenities, NDA-ready direct contracting via Vastward Ltd, and complete estate self-sufficiency."
      heroImage={SITE.photos.infinityHero}
      ctaCheckIn="2027-01-15"
      ctaCheckOut="2027-01-19"
      ctaHref="mailto:stay@aquia.ai?subject=Confidential%20Private%20Jet%20Stay%20Inquiry%20%E2%80%94%20AQUIA%20Anguilla"
      ctaButtonText="Contact Private Concierge →"
      ctaLabel="Confidential Private Aviation & NDA Concierge Desk (stay@aquia.ai)"
      faqs={[
        {
          q: "How far is AQUIA from Clayton J. Lloyd International Airport (AXA) FBO?",
          a: "AQUIA at The Arch 2640, West End is approximately 15 minutes by private SUV from Clayton J. Lloyd International Airport (AXA) and Lloyd's Aviation FBO, with tarmac meet-and-greet and expedited customs clearance arranged by our concierge.",
        },
        {
          q: "What if our aircraft requires a longer runway than AXA?",
          a: "Heavy-jet and ultra-long-range arrivals land at Princess Juliana International Airport (SXM) via Atlantic Aviation or Arrindell Aviation, then transfer seamlessly via a 25-minute private VIP speedboat to Blowing Point (10–15 minutes from AQUIA).",
        },
        {
          q: "Does AQUIA support NDA-backed contracts and discreet family-office booking?",
          a: "Yes. Vastward Ltd executes confidential direct-booking contracts, mutual NDAs on request, discreet advance security/EP walkthroughs, and direct USD bank wire settlement (saving 17.2% vs. Airbnb) with zero third-party OTA data exposure.",
        },
        {
          q: "Is there dedicated accommodation for an executive assistant, nanny, or security lead?",
          a: "Yes. Alongside 6 Super-King en-suite bedrooms, AQUIA includes 1 dedicated private single bedroom (7 bedrooms, 9.5 bathrooms total, sleeping up to 13) — ideal for a traveling assistant, nanny, or security coordinator.",
        },
        {
          q: "Can guests stay completely on-property without visiting public restaurants or spas?",
          a: "Completely. AQUIA's 15,000 sq. ft. private oceanfront point includes complimentary daily continental breakfast, a year-round in-house chef (tablet-ordered meals and drinks), a fine-dining chef on request, Couples Massage Suite, sauna, indoor cold spa pool, separate hot tub, Technogym with Pilates Reformer, tiered cinema, and a quiet white-sand beach a 2-minute walk away.",
        },
      ]}
    >
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/35 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">Direct AXA FBO Arrival (15-Minute Transfer)</h2>
          <p className="mt-2 leading-relaxed">
            Coordinate tail numbers and manifest clearance directly with AQUIA&apos;s concierge desk (+1 786-622-9479 / stay@aquia.ai). Private SUVs meet you steps from Lloyd&apos;s Aviation FBO at AXA for a smooth 15-minute West End transfer directly behind AQUIA&apos;s gates.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">NDA Discretion &amp; Private Oceanfront Point</h2>
          <p className="mt-2 leading-relaxed">
            No hotel check-in desks, no shared pools, and no public walkways crossing the estate. AQUIA&apos;s private oceanfront point and back-of-house commercial chef&apos;s kitchen allow service teams to operate invisibly while your party remains undisturbed.
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-[#131720] border border-white/10 p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-4">Private Aviation Arrival Matrix</h2>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-[#D4B475]">
              <th className="py-2.5 pr-4">Arrival Route</th>
              <th className="py-2.5 pr-4">FBO / Terminal</th>
              <th className="py-2.5 pr-4">Transfer to AQUIA</th>
              <th className="py-2.5">Best For</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Direct Private Jet to AXA</td>
              <td className="py-3 pr-4">Clayton J. Lloyd (AXA) / Lloyd&apos;s Aviation FBO</td>
              <td className="py-3 pr-4">~15 min private SUV</td>
              <td className="py-3">Light, midsize &amp; super-midsize jets; Pilatus PC-12 from SJU</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Heavy / Ultra-Long-Range to SXM</td>
              <td className="py-3 pr-4">Princess Juliana (SXM) / Atlantic Aviation or Arrindell</td>
              <td className="py-3 pr-4">25 min VIP boat + 12 min SUV</td>
              <td className="py-3">Global / Gulfstream / BBJ arrivals from US West Coast &amp; Europe</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Direct Booking &amp; Wire</td>
              <td className="py-3 pr-4">Vastward Ltd Private Concierge Desk</td>
              <td className="py-3 pr-4">NDA + USD Bank Wire</td>
              <td className="py-3">Family offices, EAs &amp; principals (save up to 17.2% vs. Airbnb)</td>
            </tr>
          </tbody>
        </table>
      </section>
    </EditorialLayout>
  );
}
