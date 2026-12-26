import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Digital Guest Compendium | AQUIA Anguilla",
  description:
    "Guest welcome guide for AQUIA West End Anguilla — estate spaces, 14-seat dining gazebo, curated West End beaches & restaurants, AXA/SXM VIP transfers & concierge.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/welcome",
  },
  openGraph: {
    title: "AQUIA Anguilla — Digital Guest Compendium",
    description: "Everything for your stay at AQUIA: 4 dining venues, private spa & cinema, West End beaches & 1-tap concierge.",
    url: "https://aquia.ai/welcome",
    images: ["/og/default.png"],
  },
};

export default function WelcomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AQUIA Home", item: SITE.domain },
      { "@type": "ListItem", position: 2, name: "Guest Compendium", item: `${SITE.domain}/welcome` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#0B0D10] text-[#F5F1E8] pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sticky top-0 z-30 bg-[#0B0D10]/95 backdrop-blur-md border-b border-[#D4B475]/25">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="font-serif tracking-[0.28em] text-lg text-[#D4B475]">AQUIA</Link>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-[#A6A095]">
            <Link href="/concierge" className="text-[#D4B475] hover:underline">Concierge</Link>
            <Link href="/trade" className="hover:text-[#D4B475]">Brokers</Link>
            <span>Guest Compendium</span>
          </div>
        </div>
        <nav className="max-w-4xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto text-xs uppercase tracking-wider">
          {[
            ["#essentials", "Essentials"],
            ["#spaces", "Spaces & Dining"],
            ["#anguilla", "Dining & Beaches"],
            ["#arrivals", "Arrivals & Transfers"],
            ["#rules", "House Guide"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="shrink-0 px-3 py-1.5 rounded-full bg-[#151A23] border border-white/10 text-[#E8E2D5] hover:border-[#D4B475]">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src={SITE.photos.infinityHero} alt="AQUIA West End Complimentary Daily Breakfast Included • 4 Living Rooms • 2 Private Pools & Wellness Spa: 1 outdoor heated oceanfront infinity pool + 1 indoor cold spa pool paired with a private sauna, Couples Massage Suite & Large Ocean-View Balcony • Private Gym with Pilates Reformer • Cinema, Arcade Room, Bar & Pool Table • 4th-Floor Rooftop Bar & Sunset Dining Deck • Charcoal Rotisserie & Gas BBQ Area" className="w-full h-full object-cover brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/30 to-transparent" />
        <div className="absolute bottom-6 inset-x-0 max-w-4xl mx-auto px-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4B475]">West End &bull; Anguilla</p>
          <h1 className="text-3xl md:text-4xl font-serif mt-1">Welcome to AQUIA</h1>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 space-y-12 mt-8">
        <section id="essentials" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#131720] border border-[#D4B475]/30 p-5">
            <div className="text-xs uppercase tracking-widest text-[#D4B475]">Estate Layout</div>
            <p className="text-sm text-[#E8E2D5] mt-2">7 Bedrooms (6 Super-King En-Suites + 1 Private Single Bedroom) &bull; 9.5 Bathrooms &bull; Sleeps 13 &bull; 15,000 sq ft oceanfront.</p>
          </div>
          <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
            <div className="text-xs uppercase tracking-widest text-[#D4B475]">Wi-Fi &amp; Room Tablets</div>
            <p className="text-sm text-[#E8E2D5] mt-2">High-speed mesh Wi-Fi throughout all 4 floors &amp; wellness pavilion. Use your in-suite tablet for room service, cocktails &amp; spa.</p>
          </div>
          <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
            <div className="text-xs uppercase tracking-widest text-[#D4B475]">Check-In / Out</div>
            <p className="text-sm text-[#E8E2D5] mt-2">Check-in from 3:00 PM (personal concierge welcome). Check-out 11:00 AM. Daily breakfast included.</p>
          </div>
        </section>

        <section id="spaces" className="space-y-4">
          <h2 className="text-2xl font-serif text-[#D4B475]">Estate Spaces &amp; Four Distinct Dining Venues</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {[
              ["14-Seat Oceanfront Gazebo", "AQUIA's signature celebratory dining pavilion set directly above West End waters for private-chef sunset feasts."],
              ["Rooftop Dining (4 Floors Up)", "Elevated 360-degree sunrise-to-sunset dining table & cocktail lounge four stories above the Caribbean Sea."],
              ["Ocean-View Guest Kitchen & Bar", "Fully appointed ocean-view guest kitchen, marble island & breakfast bar opening onto the infinity pool terrace — supported by a separate back-of-house commercial-grade chef's kitchen for private-chef service."],
              ["Outdoor Living Room Dining Table", "Shaded sea-breeze lounge & al fresco dining table steps from the infinity pool."],
              ["Private Wellness Spa & Gym", "Dedicated indoor cold spa pool, Scandinavian sauna, couples massage suite, and commercial-grade ocean-view gym."],
              ["Private Cinema & Entertainment", "Tiered velvet cinema room, billiard lounge with wet bar, classic arcade & 14-zone Sonos audio."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-xl bg-[#131720] border border-white/10 p-5">
                <h3 className="font-serif text-lg text-white">{title}</h3>
                <p className="text-[#C9C1B4] mt-1.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="anguilla" className="space-y-4">
          <h2 className="text-2xl font-serif text-[#D4B475]">Curated West End Dining &amp; Beaches</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {[
              ["Meads Bay & Shoal Bay", "World-ranked powder-white beaches minutes from AQUIA — calm swimming, sunset walks, and beach-club lounges."],
              ["Blanchards & Blanchards Beach Shack", "Iconic Meads Bay fine dining and effortless barefoot beachfront lunches."],
              ["Savi Beach Club", "Chic Meads Bay beachfront dining, sushi, cocktails & live DJ energy."],
              ["Celeste & Leon's Bar at Malliouhana", "Dramatic bluff-top Mediterranean dining and sunset rum punches overlooking Meads Bay."],
              ["Sandbar (Sandy Ground)", "Beloved waterfront tapas & cocktail spot along Anguilla's lively harbor."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-xl bg-[#131720] border border-white/10 p-5">
                <h3 className="font-serif text-lg text-white">{title}</h3>
                <p className="text-[#C9C1B4] mt-1.5">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="arrivals" className="rounded-xl bg-[#131720] border border-[#D4B475]/30 p-6 space-y-3 text-sm">
          <h2 className="text-2xl font-serif text-[#D4B475]">Arrivals &amp; VIP Transfers (AXA &amp; SXM)</h2>
          <p className="text-[#E8E2D5]"><strong>Private Aviation (AXA):</strong> Direct FBO arrivals at Clayton J. Lloyd International Airport with private SUV transfer straight to West End.</p>
          <p className="text-[#E8E2D5]"><strong>SXM → Anguilla VIP Sea Shuttles (25 min):</strong> Our concierge coordinates dockside VIP transfers with <strong>Calypso Charters</strong>, <strong>Funtime Charters</strong>, or <strong>GB Express</strong> directly from Princess Juliana Airport (SXM) to Blowing Point.</p>
        </section>

        <section id="rules" className="rounded-xl bg-[#131720] border border-white/10 p-6 space-y-2 text-sm text-[#C9C1B4]">
          <h2 className="text-2xl font-serif text-[#D4B475] mb-2">House Guidelines &amp; 1-Tap Concierge</h2>
          <p>&bull; Maximum 13 overnight guests &bull; Pets allowed on request with prior approval &bull; No smoking indoors &bull; No unauthorized events without prior Vastward Ltd approval &bull; Exterior entrance cameras face outward for estate security.</p>
          <div className="flex flex-wrap gap-3 pt-4">
            <a href={SITE.conciergeWhatsApp} target="_blank" rel="noopener noreferrer" className="px-4 py-2.5 rounded-lg bg-[#D4B475] text-[#0B0D10] text-xs font-bold uppercase tracking-wider">WhatsApp Concierge</a>
            <a href={`mailto:${SITE.conciergeEmail}`} className="px-4 py-2.5 rounded-lg border border-[#D4B475]/60 text-[#D4B475] text-xs font-bold uppercase tracking-wider">Email Concierge</a>
            <a href={`tel:${SITE.conciergePhone.replace(/[^+\d]/g, "")}`} className="px-4 py-2.5 rounded-lg border border-white/20 text-white text-xs font-bold uppercase tracking-wider">Call Desk</a>
          </div>
        </section>
      </div>
    
        {/* 5-Star Smart-Estate Pillars */}
        <div className="mt-10 rounded-2xl border border-[#C6A25A]/30 bg-[#0D1A2B]/80 p-6 md:p-8 text-left">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C6A25A] mb-2">5-Star Smart-Estate Standard</p>
          <h3 className="font-serif text-2xl text-[#F7F4EE] mb-4">Resort Technology, Gastronomy &amp; Coastal Experiences</h3>
          <ul className="grid gap-3 md:grid-cols-2 text-sm text-[#D7D2C8]">
            <li>&bull; <strong>In-Room Smart Control &amp; Room-Service Tablets:</strong> Dedicated custom tablet in every room for lighting, AC, motorized shades, audio, and one-tap room service, dining, boutique &amp; 5-star concierge ordering.</li>
            <li>&bull; <strong>14 Sonos Multi-Room Sound Zones:</strong> Seamless Spotify &amp; Apple Music audio across the 4-level main residence, 2-level amenities building, pools &amp; 4th-floor rooftop bar.</li>
            <li>&bull; <strong>360&deg; Panoramic Ocean Views &amp; Luxury Finishes:</strong> Sunrise-to-sunset West End / Anguilla Arch vistas, state-of-the-art gourmet appliances, Japanese smart bidet toilets (washlets), and resort-caliber luxury bedding &amp; fine linens.</li>
            <li>&bull; <strong>5-Star Concierge, Private Chef &amp; In-Villa Spa:</strong> Complimentary daily breakfast included, Private Chef services on request, in-villa massage &amp; beauty treatments in our Couples Massage Suite, plus direct coastal snorkeling &amp; fishing and private boat charters.</li>
          </ul>
        </div>

</main>
  );
}
