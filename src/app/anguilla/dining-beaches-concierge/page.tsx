import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "West End Anguilla Dining, Beaches & Private Chef Concierge | AQUIA",
  description:
    "Explore AQUIA's 4 private oceanfront dining venues (18-seat gazebo, rooftop dining 4 floors up, kitchen bar & outdoor living) plus Meads Bay, Blanchards, Savi Beach Club & Malliouhana.",
  openGraph: {
    title: "West End Anguilla Dining, Beaches & Concierge — AQUIA",
    description: "Four distinct private-chef dining venues at AQUIA plus Anguilla's best West End beaches.",
    images: ["/og/default.png"],
  },
};

export default function DiningBeachesPage() {
  return (
    <EditorialLayout
      slug="dining-beaches-concierge"
      eyebrow="Culinary & Coastal Lifestyle • West End"
      title="Four Oceanfront Dining Venues, Meads Bay & Bespoke Concierge"
      intro="Anguilla is the culinary capital of the Caribbean—and AQUIA brings five-star dining directly to your private coastline with daily breakfast included, room-tablet concierge service, and four dramatic venues for private-chef dinners."
      heroImage={SITE.photos.rooftopDining}
      ctaCheckIn="2027-07-26"
      ctaCheckOut="2027-07-31"
      ctaLabel="Experience AQUIA During Anguilla Summer Festival or Peak Winter"
      faqs={[
        { q: "Is daily breakfast included at AQUIA?", a: "Yes—daily breakfast and dedicated concierge support are included with every stay, with fine-dining private chefs, cocktails, and in-villa spa treatments available on demand via room tablets." },
        { q: "Which top Anguilla beaches and restaurants are closest to AQUIA?", a: "Meads Bay, Blanchards, Savi Beach Club, and Celeste & Leon's Bar at Malliouhana are all minutes away in Anguilla's West End, with Shoal Bay and Sandy Ground's Sandbar an easy drive." },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#CFC7BA]">
        {[
          ["18-Seat Oceanfront Gazebo", "Dramatic seaside pavilion hosting full-estate celebrations, sommelier tastings, and sunset feasts above West End waters."],
          ["Rooftop Dining Four Floors Up", "Elevated 360-degree sunrise-to-sunset dining & cocktail terrace overlooking passing yachts and Anguilla boat races."],
          ["Kitchen Bar & Pool Deck", "Seamless indoor-outdoor culinary theater opening straight onto the Complimentary Daily Breakfast Included • 4 Living Rooms • 2 Private Pools & Wellness Spa: 1 outdoor heated oceanfront infinity pool + 1 indoor spa cold-plunge pool paired with a private sauna • Private Gym • Cinema, Arcade Room, Bar & Pool Table • 4th-Floor Rooftop Bar & Sunset Dining Deck • Charcoal Rotisserie & Gas BBQ Area terrace."],
          ["Meads Bay & West End Icons", "Minutes to Blanchards, Savi Beach Club, Celeste & Leon's Bar at Malliouhana, and powder-white Meads Bay."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-xl bg-[#131720] border border-white/10 p-5">
            <h2 className="font-serif text-lg text-[#D4B475]">{t}</h2>
            <p className="mt-1.5">{d}</p>
          </div>
        ))}
      </div>
    </EditorialLayout>
  );
}
