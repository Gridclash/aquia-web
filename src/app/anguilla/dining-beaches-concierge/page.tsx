import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "West End Anguilla Dining, Beaches & Concierge | AQUIA",
  description:
    "Explore AQUIA's 4 private oceanfront dining venues (14-seat gazebo, 4th-floor rooftop deck, guest kitchen) plus Meads Bay, Blanchards & Cap Juluca nearby.",
  alternates: {
    canonical: "/anguilla/dining-beaches-concierge",
  },
  openGraph: {
    title: "West End Anguilla Dining, Beaches & Concierge — AQUIA",
    description: "Four distinct private-chef dining venues at AQUIA plus Anguilla's best West End beaches.",
    url: "https://aquia.ai/anguilla/dining-beaches-concierge",
    images: ["/og/default.png"],
  },
};

export default function DiningBeachesPage() {
  return (
    <EditorialLayout
      slug="dining-beaches-concierge"
      eyebrow="Culinary & Coastal Lifestyle • West End"
      title="Four Oceanfront Dining Venues, Meads Bay & Bespoke Concierge"
      intro="Anguilla is the culinary capital of the Caribbean—and AQUIA puts you a 2-minute walk from a quiet white-sand beach, a couple minutes' drive from award-winning Rendezvous Bay and Meads Bay, and steps from four dramatic private dining venues with complimentary daily continental breakfast and a year-round in-house chef."
      heroImage={SITE.photos.rooftopDining}
      ctaCheckIn="2027-07-26"
      ctaCheckOut="2027-07-31"
      ctaLabel="Experience AQUIA During Anguilla Summer Festival or Peak Winter"
      faqs={[
        { q: "Is daily breakfast and chef service available at AQUIA?", a: "Yes — complimentary daily continental breakfast (fresh croissants, pastries & coffee) is included every morning, a year-round in-house chef serves our pay-per-order house menu, room service, kids menu, and drinks via in-room tablets or staff, and a fine-dining gastronomic chef is available on request." },
        { q: "Which top Anguilla beaches and restaurants are closest to AQUIA?", a: "A quiet, uncrowded white-sand beach is just a 2-minute walk from AQUIA, and award-winning beaches including Rendezvous Bay, Meads Bay, Shoal Bay West, and Maundays Bay — plus Blanchards, Savi Beach Club, and Celeste & Leon's Bar at Malliouhana — are all just a couple minutes' drive away." },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#CFC7BA]">
        {[
          ["14-Seat Oceanfront Gazebo", "Dramatic seaside pavilion hosting full-estate celebrations, sommelier tastings, and sunset feasts above West End waters."],
          ["Rooftop Dining Four Floors Up", "Elevated 360-degree sunrise-to-sunset dining & cocktail terrace overlooking passing yachts and Anguilla boat races."],
          ["Ocean-View Guest Kitchen & Bar", "Fully appointed guest kitchen & espresso bar opening directly onto the heated infinity pool terrace — backed by a separate, comprehensive commercial-grade chef's kitchen in the back of house."],
          ["2-Min Walk to Quiet Beach & Award-Winning Bays", "A quiet white-sand beach is just a 2-minute walk away, with Rendezvous Bay, Meads Bay, Shoal Bay West, Blanchards, and Savi Beach Club just a couple minutes' drive."],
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
