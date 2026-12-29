import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Luxury Villa Near Meads Bay & Rendezvous Bay, Anguilla | AQUIA",
  description:
    "Stay at AQUIA in West End, Anguilla — a 15,000 sq. ft. 7-BR private oceanfront point estate a 2-minute walk to a quiet white-sand beach and minutes from Meads Bay, Rendezvous Bay & Shoal Bay West.",
  keywords: [
    "luxury villa near Meads Bay Anguilla",
    "Rendezvous Bay villa rental Anguilla",
    "West End Anguilla oceanfront estate",
    "Shoal Bay West luxury villa",
    "7 bedroom villa Anguilla beach access",
    "AQUIA Anguilla",
  ],
  alternates: {
    canonical: "/anguilla/meads-bay-rendezvous-bay-villa",
  },
  openGraph: {
    title: "Luxury Villa Near Meads Bay & Rendezvous Bay — AQUIA Anguilla",
    description:
      "2-minute walk to a quiet white-sand beach and a couple minutes' drive to Meads Bay, Rendezvous Bay & Shoal Bay West. 7 BR, 9.5 BA, sleeps 13. Save up to 17% direct.",
    url: "https://aquia.ai/anguilla/meads-bay-rendezvous-bay-villa",
    type: "article",
    images: ["/og/default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Villa Near Meads Bay & Rendezvous Bay | AQUIA Anguilla",
    description:
      "15,000 sq. ft. 7-BR West End oceanfront point estate — 2-min walk to a quiet white-sand beach, minutes to Meads Bay & Rendezvous Bay.",
    images: ["/og/default.png"],
  },
};

export default function MeadsRendezvousBayPage() {
  return (
    <EditorialLayout
      slug="meads-bay-rendezvous-bay-villa"
      eyebrow="West End Coastal Positioning • The Arch 2640, Anguilla"
      title="Private Oceanfront Point Villa Minutes from Meads Bay & Rendezvous Bay"
      intro="Set on a private oceanfront point at The Arch 2640 in West End, Anguilla, AQUIA combines 360-degree Caribbean privacy with effortless beach access: a 2-minute walk to a quiet, uncrowded white-sand beach and a couple minutes' drive to award-winning Rendezvous Bay, Meads Bay, and Shoal Bay West."
      heroImage={SITE.photos.infinityHorizon}
      ctaCheckIn="2027-01-15"
      ctaCheckOut="2027-01-19"
      ctaLabel="Reserve AQUIA West End Direct (Next Open Check-In Jan 15, 2027 — From $5,800/nt)"
      faqs={[
        {
          q: "How close is AQUIA to a swimming beach in West End, Anguilla?",
          a: "A quiet, uncrowded white-sand beach is a 2-minute walk from AQUIA's front gate, ideal for morning swims and sunset walks without resort crowds.",
        },
        {
          q: "How far is AQUIA from Meads Bay, Rendezvous Bay, and Shoal Bay West?",
          a: "Award-winning Rendezvous Bay, Meads Bay, and Shoal Bay West — along with West End dining icons such as Blanchards, Savi Beach Club, and Celeste at Malliouhana — are all a couple minutes' drive from AQUIA.",
        },
        {
          q: "Why choose a private oceanfront point estate over a resort on Meads Bay?",
          a: "Resort beachfront suites share pools, dining rooms, and beach loungers with hundreds of guests. AQUIA gives your group of up to 13 exclusive command of 15,000 sq. ft., 7 bedrooms (6 Super-King en-suites + 1 single), 9.5 bathrooms, a heated infinity pool, private spa, cinema, and 14-seat oceanfront gazebo — while keeping Meads Bay and Rendezvous Bay minutes away.",
        },
        {
          q: "What are AQUIA's direct nightly rates and taxes?",
          a: "Direct rates range from $5,800 to $22,000 per night depending on season (next open 2027 check-in is January 15, 2027), plus 13% Anguilla GenST and 10% Service Charge, with $0 cleaning fee and no US$3 tourism levy. Booking direct at aquia.ai saves up to 17% versus Airbnb.",
        },
        {
          q: "Is dining included or available on-site between beach days?",
          a: "Complimentary daily continental breakfast is included every morning. A year-round in-house chef prepares pay-per-order meals, kids menus, and drinks ordered from in-room tablets or staff, and a fine-dining gastronomic chef can be arranged on request.",
        },
      ]}
    >
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/35 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">2-Minute Walk: Quiet White-Sand Beach</h2>
          <p className="mt-2 leading-relaxed">
            Step out from AQUIA&apos;s private oceanfront point and arrive on calm, uncrowded white sand in two minutes on foot. Concierge stocks beach towels, chilled beverages, snorkel gear, and shade setups so spontaneous swims require zero planning.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">Couple Minutes&apos; Drive: Iconic West End Bays</h2>
          <p className="mt-2 leading-relaxed">
            Reach Rendezvous Bay&apos;s two-mile crescent facing St. Martin, Meads Bay&apos;s restaurant row (Blanchards, Jacala, Savi Beach Club, Straw Hat), and Shoal Bay West&apos;s turquoise reef in minutes by private SUV or chauffeur.
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-[#131720] border border-white/10 p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-4">West End Beach &amp; Dining Proximity from AQUIA</h2>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-[#D4B475]">
              <th className="py-2.5 pr-4">Destination</th>
              <th className="py-2.5 pr-4">Distance from AQUIA</th>
              <th className="py-2.5">Signature Experience</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Quiet White-Sand Beach</td>
              <td className="py-3 pr-4">2-minute walk</td>
              <td className="py-3">Uncrowded morning swims, coastal snorkeling, and golden-hour walks</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Rendezvous Bay</td>
              <td className="py-3 pr-4">Couple minutes&apos; drive</td>
              <td className="py-3">Calm turquoise water, St. Martin views, Bankie Banx&apos;s Dune Preserve &amp; Aurora</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Meads Bay</td>
              <td className="py-3 pr-4">Couple minutes&apos; drive</td>
              <td className="py-3">Blanchards, Jacala, Savi Beach Club, Four Seasons &amp; Malliouhana dining</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Shoal Bay West</td>
              <td className="py-3 pr-4">Couple minutes&apos; drive</td>
              <td className="py-3">Tranquil West End reef snorkeling and uncrowded sunset beach walks</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">AQUIA Estate Grounds</td>
              <td className="py-3 pr-4">On-site (15,000 sq. ft.)</td>
              <td className="py-3">Heated infinity pool, indoor cold spa pool, sauna, hot tub, 14-seat gazebo &amp; rooftop deck</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="rounded-xl bg-[#131720] border border-white/10 p-5 text-sm text-[#CFC7BA]">
        <h2 className="font-serif text-xl text-[#D4B475] mb-2">Verified 5-Star Guest Pedigree</h2>
        <p className="leading-relaxed">
          AQUIA holds verified 5-star reviews across Airbnb, Vrbo, and Booking.com, operated directly by Vastward Ltd from The Arch 2640, West End, Anguilla. Reserve directly via{" "}
          <a href="mailto:stay@aquia.ai" className="text-[#D4B475] underline">
            stay@aquia.ai
          </a>{" "}
          or +1 786-622-9479 for instant concierge coordination, complimentary daily continental breakfast, and up to 17% direct savings over OTAs.
        </p>
      </section>
    </EditorialLayout>
  );
}
