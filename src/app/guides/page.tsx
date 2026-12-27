import type { Metadata } from "next";
import Link from "next/link";
import guides from "@/data/guides.json";
import { SITE, buildGuestyDeepLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Anguilla Luxury Villa Guides & 2027 Planning Hub | AQUIA Anguilla",
  description:
    "Authoritative 2027–2029 Anguilla planning guides: West End beaches, AXA private jet & SXM sea shuttles, direct vs. OTA villa math, Festive stays, multi-generational travel, wellness & yacht charters.",
  alternates: { canonical: "/guides/" },
  openGraph: {
    title: "Anguilla Luxury Villa Guides & 2027 Planning Hub | AQUIA Anguilla",
    description:
      "Authoritative 2027–2029 Anguilla planning guides: West End beaches, AXA private jet & SXM sea shuttles, direct vs. OTA villa math, Festive stays, multi-generational travel, wellness & yacht charters.",
    url: "https://aquia.ai/guides/",
    images: ["/og/default.png"],
  },
};

const DESTINATION_PAGES = [
  { slug: "meads-bay-rendezvous-bay-villa", title: "Meads Bay & Rendezvous Bay Villa", desc: "2-minute walk to a quiet white-sand beach plus minutes to Anguilla's award-winning West End bays." },
  { slug: "private-spa-cinema-wellness-villa", title: "Private Spa, Thermal Circuit & Cinema Villa", desc: "Indoor cold spa pool, Finnish sauna, hot tub, Couples Massage Suite, Technogym & tiered cinema." },
  { slug: "family-reunion-villa-13-guests", title: "Multi-Generational Family Reunion Villa (13 Guests)", desc: "7 bedrooms (6 Super-King suites + 1 single), 9.5 baths, arcade, cinema & tablet kids menu." },
  { slug: "st-barths-to-anguilla-yacht-villa", title: "St. Barths to Anguilla Superyacht Split-Week", desc: "Anchor off Rendezvous or Meads Bay and extend your charter with 5–7 private nights ashore." },
  { slug: "private-jet-axa-villa-anguilla", title: "Private Jet (AXA FBO) & Discretion Villa", desc: "15-minute tarmac-to-villa arrival via Clayton J. Lloyd FBO with NDA-ready privacy." },
  { slug: "direct-booking-vs-airbnb-vrbo", title: "Direct Booking vs. Airbnb, Vrbo & Booking.com", desc: "Exact 2027–2029 fee breakdown showing how direct saves 15.5%–17.2% with $0 cleaning fee." },
];

export default function GuidesIndexPage() {
  const directUrl = buildGuestyDeepLink("2027-01-07", "2027-01-12", 10);

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#141517] pb-20">
      <header className="border-b border-[#E5DFD3] bg-[#FAF8F5]/95 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <Link href="/" className="font-serif tracking-[0.28em] text-lg md:text-xl text-[#9C7A3C] shrink-0">AQUIA</Link>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-[#55524C]">
            <Link href="/" className="hover:text-[#9C7A3C]">Estate</Link>
            <Link href="/trade" className="hidden sm:inline hover:text-[#9C7A3C]">Advisors</Link>
            <Link href="/concierge" className="hidden sm:inline hover:text-[#9C7A3C]">Concierge</Link>
            <a href={directUrl} target="_blank" rel="noopener noreferrer" className="px-3.5 py-1.5 rounded bg-[#9C7A3C] text-white font-semibold whitespace-nowrap">
              Book Direct
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 pt-12 space-y-12">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.26em] text-[#9C7A3C] font-mono">AQUIA Anguilla &bull; 2027–2029 Planning Library</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-2 text-[#141517]">Anguilla Luxury Villa Guides &amp; Estate Briefings</h1>
          <p className="mt-4 text-base text-[#4A4741] leading-relaxed">
            Transparent 2027–2029 data on Anguilla&apos;s West End beaches, private aviation &amp; sea shuttles, direct vs. OTA villa economics, Festive contracts, wellness retreats, and multi-generational travel — published directly by {SITE.name}.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-[#141517] mb-5">10 In-Depth Anguilla Authority Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guides.map((g, idx) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}/`}
                className="group rounded-xl border border-[#E5DFD3] bg-white p-6 hover:border-[#9C7A3C] transition shadow-sm"
              >
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9C7A3C]">Guide {String(idx + 1).padStart(2, "0")}</div>
                <h3 className="font-serif text-xl text-[#141517] group-hover:text-[#9C7A3C] mt-1.5 transition">{g.title}</h3>
                <p className="text-sm text-[#5A564E] mt-2 line-clamp-2">{g.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-[#141517] mb-5">Estate Experience &amp; Arrival Briefings</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DESTINATION_PAGES.map((p) => (
              <Link
                key={p.slug}
                href={`/anguilla/${p.slug}/`}
                className="group rounded-xl border border-[#E5DFD3] bg-white p-5 hover:border-[#9C7A3C] transition"
              >
                <h3 className="font-serif text-lg text-[#141517] group-hover:text-[#9C7A3C] transition">{p.title}</h3>
                <p className="text-xs text-[#5A564E] mt-2 leading-relaxed">{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="max-w-5xl mx-auto px-4 mt-16 pt-8 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.18em] text-[#6B665D]">
        <span>AQUIA Anguilla &middot; West End &middot; Operated by Vastward Ltd.</span>
        <div className="flex flex-wrap gap-5">
          <Link href="/" className="hover:text-[#9C7A3C]">Estate</Link>
          <Link href="/trade/" className="hover:text-[#9C7A3C]">Advisors</Link>
          <Link href="/terms/" className="hover:text-[#9C7A3C]">Terms</Link>
          <Link href="/privacy/" className="hover:text-[#9C7A3C]">Privacy</Link>
          <a href={`mailto:${SITE.conciergeEmail}`} className="hover:text-[#9C7A3C]">{SITE.conciergeEmail}</a>
        </div>
      </footer>
    </main>
  );
}
