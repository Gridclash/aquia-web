import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "7-Bedroom Oceanfront Luxury Estate in Anguilla (Sleeps 13) | AQUIA",
  description:
    "Designed for multi-generational families, milestone celebrations & C-suite retreats: 7 bedrooms (6 Super-King en-suite suites + 1 private single bedroom), 9.5 baths, sleeps 13, private spa, cinema, gym & Complimentary Daily Breakfast Included • 4 Living Rooms • 2 Private Pools & Wellness Spa: 1 outdoor heated oceanfront infinity pool + 1 indoor spa cold-plunge pool paired with a private sauna, Couples Massage Suite & Large Ocean-View Balcony • Private Gym with Pilates Reformer • Cinema, Arcade Room, Bar & Pool Table • 4th-Floor Rooftop Bar & Sunset Dining Deck • Charcoal Rotisserie & Gas BBQ Area.",
  openGraph: {
    title: "7-Bedroom Oceanfront Estate in Anguilla — AQUIA",
    description: "7 bedrooms (6 Super-King en-suites + 1 private single bedroom), 9.5 baths, sleeps 13 in West End Anguilla. Pets welcome with prior approval.",
    images: ["/og/default.png"],
  },
};

export default function SevenBedroomPage() {
  return (
    <EditorialLayout
      slug="7-bedroom-oceanfront-estate"
      eyebrow="15,000 Sq Ft • 6 Super-King En-Suites + 1 Private Single Bedroom"
      title="7-Bedroom Oceanfront Estate for Families & Executive Retreats"
      intro="AQUIA pairs 6 full Super-King en-suite bedrooms with 1 dedicated private single bedroom (ideal for a solo guest, teen, nanny, or private assistant) and 9.5 total bathrooms across a 4-story oceanfront main residence and 2-story wellness pavilion — sleeping up to 13 guests comfortably."
      heroImage={SITE.photos.primarySuite}
      ctaCheckIn="2027-02-01"
      ctaCheckOut="2027-02-06"
      ctaLabel="Book Peak Winter 2027 Direct (From $5,100/nt — Save up to 20% Direct)"
      faqs={[
        { q: "What is the exact bedroom and bed configuration at AQUIA?", a: "AQUIA features 7 bedrooms and 9.5 bathrooms for up to 13 guests: 6 Super-King en-suite bedrooms plus 1 private single bedroom ideal for a solo guest, teen, nanny, or private assistant." },
        { q: "Are pets allowed at AQUIA Anguilla?", a: "Pets are welcome with prior approval (guests must arrange Anguilla Department of Agriculture pet import permits ahead of arrival)." },
        { q: "Is AQUIA suitable for C-suite or founder executive offsites?", a: "Yes. With 6 Super-King en-suite suites plus 1 private single bedroom, high-speed mesh Wi-Fi, dedicated workspaces, an 18-seat oceanfront gazebo, rooftop sunset deck, private gym, sauna, and cold plunge, AQUIA hosts up to 13 executives seamlessly." },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-xl text-[#D4B475] mb-2">Four-Story Main Oceanfront Residence</h2>
          <p>Panoramic sunrise-to-sunset Caribbean exposures, chef&apos;s kitchen opening to the 2 Private Pools & Wellness Spa: 1 outdoor heated oceanfront infinity pool + 1 indoor spa cold-plunge pool paired with a private sauna, Couples Massage Suite & Large Ocean-View Balcony terrace, rooftop dining four floors above the water, and multiple oceanfront suites.</p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h2 className="font-serif text-xl text-[#D4B475] mb-2">Two-Story Wellness &amp; Entertainment Pavilion</h2>
          <p>Dedicated private spa with cold plunge &amp; Scandinavian sauna, Couples Massage Suite (in-villa massage &amp; beauty treatments), tiered private cinema, private gym with Pilates Reformer, billiard lounge, full arcade room, private bar, large ocean-view balcony, and private guest suite.</p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-[#D4B475]/30 p-5 md:col-span-2">
          <h2 className="font-serif text-xl text-[#D4B475] mb-2">5-Star Smart-Estate Technology &amp; Coastal Experiences</h2>
          <p>Dedicated custom smart tablet in every room (lighting, AC, shades, audio &amp; one-tap room service/concierge ordering), 14 Sonos multi-room sound zones (Spotify &amp; Apple Music), 360&deg; panoramic West End / Anguilla Arch views, state-of-the-art gourmet appliances, Japanese smart bidet toilets (washlets), resort-caliber luxury bedding &amp; fine linens, complimentary daily breakfast, 5-star concierge, Private Chef on request, and direct coastal snorkeling &amp; fishing plus private boat charters.</p>
        </div>
      </div>
    </EditorialLayout>
  );
}
