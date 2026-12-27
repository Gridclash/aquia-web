import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "7-Bedroom Family Reunion Villa in Anguilla for 13 Guests | AQUIA",
  description:
    "Host 13 guests across 7 bedrooms (6 Super-King en-suites + 1 single) and 9.5 bathrooms at AQUIA West End, Anguilla — with arcade, tiered cinema, 14-seat gazebo, kids menu via room tablets & 2-min walk to a quiet beach.",
  keywords: [
    "family reunion villa Anguilla 13 guests",
    "7 bedroom family villa Anguilla",
    "multi generational luxury villa Caribbean",
    "Anguilla villa with arcade and cinema",
    "kid friendly ultra luxury villa Anguilla",
    "AQUIA Anguilla family estate",
  ],
  alternates: {
    canonical: "/anguilla/family-reunion-villa-13-guests",
  },
  openGraph: {
    title: "7-Bedroom Family Reunion Villa for 13 Guests — AQUIA Anguilla",
    description:
      "6 Super-King en-suites + 1 private single bedroom, 9.5 baths, arcade, cinema, 14-seat oceanfront gazebo, kids menu via in-room tablets & 2-min walk to a quiet white-sand beach.",
    url: "https://aquia.ai/anguilla/family-reunion-villa-13-guests",
    type: "article",
    images: ["/og/default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Family Reunion Villa in Anguilla for 13 Guests | AQUIA",
    description:
      "15,000 sq. ft. 7-BR, 9.5-BA West End oceanfront estate built for multi-generational families — cinema, arcade, 14-seat gazebo & tablet-ordered kids menu.",
    images: ["/og/default.png"],
  },
};

export default function FamilyReunionVillaPage() {
  return (
    <EditorialLayout
      slug="family-reunion-villa-13-guests"
      eyebrow="Multi-Generational Estate • 7 BR · 9.5 BA · Sleeps 13"
      title="The 7-Bedroom Anguilla Estate Built for 13-Guest Family Reunions"
      intro="Planning a three-generation family reunion in the Caribbean usually forces a compromise between adult tranquility and teen or kids' entertainment. AQUIA's 15,000 sq. ft. private oceanfront point estate separates four quiet stories of oceanfront living from a dedicated 2-story entertainment and wellness pavilion — so grandparents, parents, teens, and younger children all thrive under one roof."
      heroImage={SITE.photos.diningGazebo}
      ctaCheckIn="2027-03-20"
      ctaCheckOut="2027-03-25"
      ctaLabel="Reserve AQUIA for Your 2027 Family Gathering (Save up to 17% Direct)"
      faqs={[
        {
          q: "How are the 7 bedrooms and 9.5 bathrooms configured for a multi-generational family?",
          a: "AQUIA sleeps up to 13 guests across 6 full Super-King en-suite bedrooms (giving every adult couple an equal primary-caliber suite) plus 1 dedicated private single bedroom ideal for a teen, solo traveler, nanny, or traveling assistant, with 9.5 total bathrooms.",
        },
        {
          q: "What keeps kids and teenagers entertained at AQUIA?",
          a: "Kids and teens have a full arcade room, tiered private cinema, billiard/pool table, heated outdoor infinity pool, coastal snorkeling, and a quiet white-sand beach just a 2-minute walk away — while adults enjoy the sauna, indoor cold spa pool, hot tub, Couples Massage Suite, and 4th-floor sunset rooftop deck.",
        },
        {
          q: "How does family dining and the kids menu work at AQUIA?",
          a: "Complimentary daily continental breakfast is served every morning. Throughout the day, our year-round in-house chef prepares pay-per-order meals from the house menu, dedicated kids menu, and drinks menu — ordered directly from the custom smart tablet in every room or via staff. A fine-dining chef is also available on request for milestone reunion dinners in the 14-seat oceanfront gazebo.",
        },
        {
          q: "Can our family bring a dog or pet to AQUIA Anguilla?",
          a: "Yes — pets are welcome on request with prior approval (guests arrange standard Anguilla Department of Natural Resources pet import permits ahead of travel, and our concierge guides the process).",
        },
        {
          q: "What is the per-guest cost of renting AQUIA direct for 13 family members?",
          a: "At direct rates starting from $5,800/night (up to $22,000/night during Festive), a 13-guest family pays as little as ~$446/person/night before 13% GenST and 10% Service Charge ($0 cleaning fee, no US$3 levy) — often less than booking 6–7 separate five-star resort suites on Meads Bay while saving up to 17% vs. Airbnb.",
        },
      ]}
    >
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/35 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">6 Equal Super-King En-Suites + 1 Private Single</h2>
          <p className="mt-2 leading-relaxed">
            No sibling draws the short straw: six spacious Super-King en-suite bedrooms feature resort-caliber linens, Japanese smart washlets, and panoramic West End light, plus a seventh private single bedroom for a teen, grandparent&apos;s companion, or nanny.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">One-Tap Kids Menu &amp; 14-Seat Reunion Gazebo</h2>
          <p className="mt-2 leading-relaxed">
            Start every morning with complimentary continental breakfast, order kids&apos; favorites or poolside smoothies from in-room tablets via our year-round in-house chef, and gather all 13 guests for sunset feasts in the 14-seat oceanfront gazebo or 4th-floor rooftop deck.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">Dedicated Kids &amp; Teen Entertainment Wing</h2>
          <p className="mt-2 leading-relaxed">
            The 2-story pavilion&apos;s full arcade room, tiered cinema, private bar, and pool table keep younger generations engaged for hours — acoustically separated from the quiet oceanfront bedrooms and spa.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-xl text-[#D4B475]">Calm Beaches &amp; Pet-Friendly Estate</h2>
          <p className="mt-2 leading-relaxed">
            Walk 2 minutes to a quiet white-sand beach or drive a couple minutes to calm, shallow Rendezvous Bay and Meads Bay. Family pets are welcome on request with prior approval.
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-[#131720] border border-white/10 p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-4">Three-Generation Day at AQUIA</h2>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-[#D4B475]">
              <th className="py-2.5 pr-4">Time of Day</th>
              <th className="py-2.5 pr-4">Adults &amp; Grandparents</th>
              <th className="py-2.5">Kids &amp; Teens</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Morning</td>
              <td className="py-3 pr-4">Complimentary continental breakfast, rooftop Pilates/yoga, 2-min beach walk</td>
              <td className="py-3">Heated infinity pool swim &amp; coastal snorkeling</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Afternoon</td>
              <td className="py-3 pr-4">Sauna, indoor cold spa pool, Couples Massage Suite or Meads Bay lunch</td>
              <td className="py-3">Tablet-ordered kids menu lunch, arcade tournaments &amp; pool table</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Sunset &amp; Evening</td>
              <td className="py-3 pr-4">4th-floor rooftop cocktails &amp; 14-seat gazebo private-chef dinner</td>
              <td className="py-3">Private movie night in the tiered cinema with in-house snacks</td>
            </tr>
          </tbody>
        </table>
      </section>
    </EditorialLayout>
  );
}
