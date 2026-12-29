import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Festive Christmas & New Year's Villa in Anguilla | AQUIA",
  description:
    "Book AQUIA direct in West End, Anguilla and save up to 17% vs. OTAs — Inaugural Season from $5,800/nt, High Winter $8,500/nt, Festive Christmas (Dec 18–26) & New Year's (Dec 26–Jan 3) $22,000/nt (7n min; flexible 5+ nights on direct request).",
  alternates: {
    canonical: "/anguilla/festive-christmas-new-years-villa",
  },
  openGraph: {
    title: "Christmas & New Year's Luxury Villa in Anguilla — AQUIA",
    description: "Book direct at Aquia.ai and save up to 17% vs. OTAs on AQUIA's 7-BR West End oceanfront estate.",
    url: "https://aquia.ai/anguilla/festive-christmas-new-years-villa",
    images: ["/og/default.png"],
  },
};

export default function FestivePage() {
  return (
    <EditorialLayout
      slug="festive-christmas-new-years-villa"
      eyebrow="Soft Opening & Festive 2027–2029 · West End Anguilla"
      title="Christmas & New Year's Oceanfront Estate in Anguilla"
      intro="Anguilla's premier 7-bedroom oceanfront villas normally sell out 12 months before Festive. Book AQUIA direct from January 15, 2027 onward at transparent per-night net rates — saving up to 17% vs. OTAs (including an extra 2% Bank Wire privilege)."
      heroImage={SITE.photos.infinityHero}
      ctaCheckIn="2027-12-18"
      ctaCheckOut="2027-12-25"
      ctaHref="mailto:stay@aquia.ai?subject=AQUIA%20Festive%20Stay%20Inquiry%20(Christmas%20%2F%20New%20Year's)"
      ctaButtonText="Request Festive Stay →"
      ctaLabel="Request Festive Stay (Concierge Contract) — $22,000/nt"
      faqs={[
        { q: "What are AQUIA's minimum stay requirements for Soft Opening and Festive?", a: "First bookable check-in is January 15, 2027. January Opening stays carry a 3-night minimum for MLK Weekend ($6,500/nt Direct) and 4-night minimum for Late January ($6,200/nt Direct), High Winter 4–5 nights ($8,500/nt), and Festive 2027/28 & 2028/29 are split into Christmas Week (Dec 18–26) and New Year's Week (Dec 26–Jan 3) at $22,000/nt Direct — Request to Book by private concierge contract (7-night standard minimum, with flexible 5+ night Festive stays available on direct concierge request). Complimentary daily continental breakfast is included, an in-house chef is available year-round for pay-per-order room service, house & kids menus, and drinks via in-room tablets, and a fine-dining gastronomic chef is available on request." },
        { q: "How much do I save booking AQUIA direct vs. Airbnb or Booking.com?", a: "Booking directly via Aquia.ai carries 0% OTA commission markup — saving 15.5% vs. Airbnb (+18.34% markup) by card, or 17.2% with our extra 2% Bank Wire privilege, plus savings vs. Booking.com (+17.65%) and Vrbo (+13.64%)." },
        { q: "Does AQUIA accommodate multi-generational Festive gatherings?", a: "Yes — AQUIA sleeps 13 guests across 7 Bedrooms (6 Super-King En-Suites + 1 Private Single Bedroom), 9.5 bathrooms, a 14-seat oceanfront dining gazebo, rooftop dining four floors up, private spa, and cinema." },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          ["January Opening", "Jan 15 – Jan 31, 2027", "$6,200–$6,500 / nt Direct", "3n–4n min (+13% GenST +10% SC)"],
          ["High Winter 2027 & 2028", "Feb 12 – Mar 19 / Jan–Apr 2028", "$8,500 / nt Direct", "4n–5n min (+13% GenST +10% SC)"],
          ["Festive: Christmas & New Year's", "Xmas Dec 18–26 · NYE Dec 26–Jan 3", "$22,000 / nt Direct", "Request to Book · 7n std min (5n+ on direct request)"],
        ].map(([t, d, p, n]) => (
          <div key={t} className="rounded-xl bg-[#131720] border border-[#D4B475]/35 p-5">
            <div className="text-xs uppercase tracking-widest text-[#D4B475]">{t}</div>
            <div className="text-sm text-[#C9C1B4] mt-1">{d}</div>
            <div className="text-2xl font-serif text-white mt-2">{p}</div>
            <div className="text-xs text-[#A6A095] mt-1">{n}</div>
          </div>
        ))}
      </div>
    </EditorialLayout>
  );
}
