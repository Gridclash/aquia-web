import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Anguilla Luxury Villa with Private Spa, Sauna & Cinema | AQUIA",
  description:
    "AQUIA is a 15,000 sq. ft. 7-BR oceanfront point estate in West End, Anguilla featuring an indoor cold spa pool, Scandinavian sauna, separate hot tub, Couples Massage Suite, Technogym with Pilates Reformer & tiered cinema.",
  keywords: [
    "Anguilla villa with private spa and sauna",
    "luxury wellness villa Anguilla",
    "Caribbean villa indoor indoor cold spa pool sauna",
    "Anguilla villa private cinema Technogym",
    "Pilates Reformer luxury villa Caribbean",
    "AQUIA Anguilla wellness pavilion",
  ],
  alternates: {
    canonical: "/anguilla/private-spa-cinema-wellness-villa",
  },
  openGraph: {
    title: "Private Spa, Cold Pool, Sauna & Cinema Villa — AQUIA Anguilla",
    description:
      "Dedicated 2-story wellness & entertainment pavilion in West End, Anguilla: indoor cold spa pool, sauna, hot tub, Couples Massage Suite, Technogym + Pilates Reformer & tiered cinema.",
    url: "https://aquia.ai/anguilla/private-spa-cinema-wellness-villa",
    type: "article",
    images: ["/og/default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anguilla Villa with Private Spa, Sauna & Cinema | AQUIA",
    description:
      "Heated outdoor infinity pool, indoor cold spa pool, hot tub, sauna, Couples Massage Suite, Technogym + Pilates Reformer & tiered cinema in West End, Anguilla.",
    images: ["/og/default.png"],
  },
};

export default function PrivateSpaCinemaWellnessPage() {
  return (
    <EditorialLayout
      slug="private-spa-cinema-wellness-villa"
      eyebrow="Private Thermal Circuit & Cinema • 15,000 Sq Ft Wellness Estate"
      title="Anguilla's Private Oceanfront Spa, Wellness & Cinema Estate"
      intro="Most Caribbean villas offer a single pool and a basic treadmill. AQUIA pairs its 4-story oceanfront main residence with a dedicated 2-story Wellness & Entertainment Pavilion — delivering a true contrast-therapy spa circuit (indoor cold spa pool, Scandinavian sauna, separate hot tub, Couples Massage Suite), Technogym studio with Pilates Reformer, and tiered private cinema."
      heroImage={SITE.photos.spaPlunge}
      ctaCheckIn="2027-02-01"
      ctaCheckOut="2027-02-06"
      ctaLabel="Book Your Private Wellness & Spa Retreat Direct (Save up to 17%)"
      faqs={[
        {
          q: "What wellness and thermal spa facilities are inside AQUIA?",
          a: "AQUIA includes a heated outdoor oceanfront infinity pool, a dedicated indoor cold spa pool, a separate hot tub, a Scandinavian dry sauna, a private Couples Massage Suite for in-villa spa and beauty treatments, and a Technogym fitness studio equipped with a Pilates Reformer.",
        },
        {
          q: "Can guests complete a hot-cold contrast therapy circuit on-site?",
          a: "Yes. Guests move directly between the Scandinavian sauna, separate hot tub, and indoor cold spa pool inside the private Wellness Pavilion without sharing space with outside hotel guests.",
        },
        {
          q: "Does AQUIA have a private cinema and evening entertainment spaces?",
          a: "Yes. The 2-story pavilion houses a tiered acoustic home cinema, full arcade room, private bar, and billiard/pool table, complemented by 14 Sonos multi-room audio zones and in-room smart control tablets.",
        },
        {
          q: "Can AQUIA's concierge arrange therapists, Pilates instructors, and wellness menus?",
          a: "Yes. Our concierge schedules licensed massage therapists and estheticians in the Couples Massage Suite, private Pilates Reformer and rooftop yoga sessions on the 4th-floor deck, and customized wellness meals from our year-round in-house chef or fine-dining chef on request.",
        },
        {
          q: "How many guests can stay for a private wellness retreat?",
          a: "AQUIA sleeps up to 13 guests across 7 bedrooms (6 Super-King en-suites + 1 private single bedroom) and 9.5 bathrooms, with complimentary daily continental breakfast included.",
        },
      ]}
    >
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/35 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">Thermal &amp; Hydrotherapy Circuit</h2>
          <p className="mt-2 leading-relaxed">
            Alternate between the Scandinavian sauna, separate hydrotherapy hot tub, indoor cold spa pool, and the heated outdoor oceanfront infinity pool overlooking West End waters.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">Couples Massage Suite &amp; Technogym</h2>
          <p className="mt-2 leading-relaxed">
            Dedicated Couples Massage Suite for in-villa bodywork and facials, paired with a climate-controlled Technogym studio, Pilates Reformer, and 4th-floor sunrise yoga deck.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-lg text-[#D4B475]">Tiered Cinema, Bar &amp; Games Lounge</h2>
          <p className="mt-2 leading-relaxed">
            Unwind after sunset in the tiered private cinema, full arcade room, private cocktail bar, and pool table lounge — with one-tap drink and snack service via room tablets.
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-[#131720] border border-white/10 p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-4">AQUIA Wellness Pavilion vs. Typical Luxury Villa</h2>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-[#D4B475]">
              <th className="py-2.5 pr-4">Amenity</th>
              <th className="py-2.5 pr-4">AQUIA Anguilla (15,000 sq. ft.)</th>
              <th className="py-2.5">Standard 5–7 BR Villa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Water &amp; Thermal</td>
              <td className="py-3 pr-4">Heated infinity pool + indoor cold spa pool + separate hot tub + sauna</td>
              <td className="py-3">Single unheated or heated outdoor pool</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Spa Treatments</td>
              <td className="py-3 pr-4">Dedicated Couples Massage Suite on-site</td>
              <td className="py-3">Portable table set up on a bedroom balcony</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Fitness Studio</td>
              <td className="py-3 pr-4">Technogym suite + Pilates Reformer + 4th-floor rooftop deck</td>
              <td className="py-3">Basic dumbbells or shared resort gym</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Nightlife &amp; Media</td>
              <td className="py-3 pr-4">Tiered cinema, full arcade, private bar, pool table, 14 Sonos zones</td>
              <td className="py-3">Living-room television</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">Culinary &amp; Service</td>
              <td className="py-3 pr-4">Complimentary daily breakfast + year-round in-house chef (tablet ordering) + fine-dining chef on request</td>
              <td className="py-3">External catering required for every meal</td>
            </tr>
          </tbody>
        </table>
      </section>
    </EditorialLayout>
  );
}
