import type { Metadata } from "next";
import EditorialLayout from "@/components/EditorialLayout";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Book AQUIA Anguilla Direct vs. Airbnb & Vrbo — Save 15.5%–16.9%",
  description:
    "Compare booking AQUIA Anguilla direct at aquia.ai vs. Airbnb (+18.34% markup), Booking.com (+17.65%), and Vrbo (+13.64%). Transparent math: save 15.5% by card or 16.9% via USD bank wire, $0 cleaning fee, no US$3 levy.",
  keywords: [
    "book AQUIA Anguilla direct",
    "Anguilla luxury villa direct booking vs Airbnb",
    "save Airbnb service fee luxury villa",
    "AQUIA Anguilla rates direct vs Vrbo",
    "West End Anguilla villa no booking fee",
    "Vastward Ltd AQUIA direct",
  ],
  alternates: {
    canonical: "/anguilla/direct-booking-vs-airbnb-vrbo",
  },
  openGraph: {
    title: "AQUIA Direct Booking vs. Airbnb, Booking.com & Vrbo — Save 15.5%–16.9%",
    description:
      "Line-by-line rate comparison for AQUIA Anguilla: $0 cleaning fee, no US$3 levy, +13% GenST +10% Service Charge, and up to $38,528 in direct savings on Festive stays.",
    url: "https://aquia.ai/anguilla/direct-booking-vs-airbnb-vrbo",
    type: "article",
    images: ["/og/default.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book AQUIA Anguilla Direct vs. Airbnb & Vrbo — Save 15.5%–16.9%",
    description:
      "Exact transparent pricing math comparing aquia.ai direct booking against Airbnb, Booking.com & Vrbo for AQUIA's 7-BR West End estate.",
    images: ["/og/default.png"],
  },
};

export default function DirectBookingVsOtaPage() {
  return (
    <EditorialLayout
      slug="direct-booking-vs-airbnb-vrbo"
      eyebrow="Transparent Pricing Math • 0% OTA Commission Markup"
      title="Booking AQUIA Direct vs. Airbnb, Booking.com & Vrbo: Save 15.5%–16.9%"
      intro="AQUIA Anguilla carries verified 5-star reviews across Airbnb, Vrbo, and Booking.com — and the exact same 15,000 sq. ft. 7-bedroom oceanfront estate, staff, and concierge is available directly through Vastward Ltd at aquia.ai with zero OTA markup. Here is the exact line-by-line math showing how direct guests save 15.5% by card or 16.9% via USD bank wire."
      heroImage={SITE.photos.terraceDining}
      ctaCheckIn="2027-02-12"
      ctaCheckOut="2027-02-17"
      ctaLabel="Lock In Direct Net Rates at aquia.ai (Save 15.5% Card / 16.9% Wire)"
      faqs={[
        {
          q: "Why is booking AQUIA direct 15.5% to 16.9% cheaper than Airbnb?",
          a: "Online travel agencies charge host and guest commissions that require a +18.34% channel markup on Airbnb (+17.65% on Booking.com and +13.64% on Vrbo). Booking direct at aquia.ai eliminates that markup — saving 15.5% immediately by credit card (1 - 1/1.1834), or 16.9% when settling via direct USD bank wire (extra 2% off accommodation).",
        },
        {
          q: "What taxes and fees apply to a direct booking at AQUIA Anguilla?",
          a: "Every direct booking includes 13% Anguilla GenST and 10% Service Charge (23% combined on accommodation), a $0 cleaning fee, and NO US$3 per-person/night tourism levy. A refundable $3,000 damage hold is authorized 3 days before check-in.",
        },
        {
          q: "Are the reviews on Airbnb, Vrbo, and Booking.com for the same property and operator?",
          a: "Yes. AQUIA holds verified 5-star reviews across Airbnb, Vrbo, and Booking.com and is operated directly by Vastward Ltd from The Arch 2640, West End, Anguilla. Direct bookings sync live with our Guesty Pro PMS calendar.",
        },
        {
          q: "When is the next open check-in date for 2027 and what are direct nightly rates?",
          a: "Next open 2027 check-in is January 15, 2027. Direct net rates run from $5,800/night (Low Season) and $6,200–$6,500/night (January Opening) to $8,500/night (High Winter) and $22,000/night (Festive Christmas & New Year's).",
        },
        {
          q: "How do I request the extra 2% USD bank wire privilege?",
          a: "Email stay@aquia.ai or call/WhatsApp +1 786-622-9479 with your preferred dates and guest count (up to 13). Vastward Ltd issues a formal direct reservation agreement and USD wire instructions with the 2% accommodation reduction applied.",
        },
      ]}
    >
      <section className="rounded-2xl bg-[#131720] border border-[#D4B475]/35 p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-1">Example 1: 5-Night High Winter Stay ($8,500/nt Direct)</h2>
        <p className="text-xs text-[#A6A095] mb-4">
          All-in totals include +13% Anguilla GenST +10% Service Charge (23% total), $0 cleaning fee, and no US$3 levy.
        </p>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-[#D4B475]">
              <th className="py-2.5 pr-4">Booking Channel</th>
              <th className="py-2.5 pr-4">Channel Markup</th>
              <th className="py-2.5 pr-4">5-Night Accom.</th>
              <th className="py-2.5 pr-4">Taxes &amp; SC (23%)</th>
              <th className="py-2.5 pr-4">All-In Total</th>
              <th className="py-2.5">Savings vs. Airbnb</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr className="bg-[#D4B475]/10">
              <td className="py-3 pr-4 font-semibold text-[#D4B475]">aquia.ai Direct (USD Bank Wire)</td>
              <td className="py-3 pr-4">0% (-2% Wire)</td>
              <td className="py-3 pr-4">$41,650.00</td>
              <td className="py-3 pr-4">$9,579.50</td>
              <td className="py-3 pr-4 font-semibold text-white">$51,229.50</td>
              <td className="py-3 font-semibold text-[#D4B475]">Save $10,632.74 (16.9%)</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">aquia.ai Direct (Credit Card)</td>
              <td className="py-3 pr-4">0%</td>
              <td className="py-3 pr-4">$42,500.00</td>
              <td className="py-3 pr-4">$9,775.00</td>
              <td className="py-3 pr-4 font-medium text-white">$52,275.00</td>
              <td className="py-3 text-[#D4B475]">Save $9,587.24 (15.5%)</td>
            </tr>
            <tr>
              <td className="py-3 pr-4">Vrbo</td>
              <td className="py-3 pr-4">+13.64%</td>
              <td className="py-3 pr-4">$48,297.00</td>
              <td className="py-3 pr-4">$11,108.31</td>
              <td className="py-3 pr-4">$59,405.31</td>
              <td className="py-3 text-[#A6A095]">+$8,175.81 vs. Wire</td>
            </tr>
            <tr>
              <td className="py-3 pr-4">Booking.com</td>
              <td className="py-3 pr-4">+17.65%</td>
              <td className="py-3 pr-4">$50,001.25</td>
              <td className="py-3 pr-4">$11,500.29</td>
              <td className="py-3 pr-4">$61,501.54</td>
              <td className="py-3 text-[#A6A095]">+$10,272.04 vs. Wire</td>
            </tr>
            <tr>
              <td className="py-3 pr-4">Airbnb</td>
              <td className="py-3 pr-4">+18.34%</td>
              <td className="py-3 pr-4">$50,294.50</td>
              <td className="py-3 pr-4">$11,567.74</td>
              <td className="py-3 pr-4">$61,862.24</td>
              <td className="py-3 text-[#A6A095]">Baseline OTA High</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="rounded-2xl bg-[#131720] border border-white/10 p-6 overflow-x-auto">
        <h2 className="font-serif text-2xl text-[#D4B475] mb-1">Example 2: 7-Night Festive Stay ($22,000/nt Direct)</h2>
        <p className="text-xs text-[#A6A095] mb-4">
          Christmas Week (Dec 18–26) or New Year&apos;s Week (Dec 26–Jan 3) via private Vastward Ltd concierge contract.
        </p>
        <table className="w-full text-left text-sm text-[#CFC7BA] border-collapse">
          <thead>
            <tr className="border-b border-white/15 text-xs uppercase tracking-wider text-[#D4B475]">
              <th className="py-2.5 pr-4">Booking Channel</th>
              <th className="py-2.5 pr-4">7-Night Accom.</th>
              <th className="py-2.5 pr-4">Taxes &amp; SC (23%)</th>
              <th className="py-2.5 pr-4">All-In Total</th>
              <th className="py-2.5">Direct Savings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr className="bg-[#D4B475]/10">
              <td className="py-3 pr-4 font-semibold text-[#D4B475]">aquia.ai Direct (USD Bank Wire)</td>
              <td className="py-3 pr-4">$150,920.00</td>
              <td className="py-3 pr-4">$34,711.60</td>
              <td className="py-3 pr-4 font-semibold text-white">$185,631.60</td>
              <td className="py-3 font-semibold text-[#D4B475]">Save $38,528.03 (16.9%)</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-medium text-white">aquia.ai Direct (Credit Card)</td>
              <td className="py-3 pr-4">$154,000.00</td>
              <td className="py-3 pr-4">$35,420.00</td>
              <td className="py-3 pr-4 font-medium text-white">$189,420.00</td>
              <td className="py-3 text-[#D4B475]">Save $34,739.63 (15.5%)</td>
            </tr>
            <tr>
              <td className="py-3 pr-4">Airbnb (+18.34% Markup)</td>
              <td className="py-3 pr-4">$182,243.60</td>
              <td className="py-3 pr-4">$41,916.03</td>
              <td className="py-3 pr-4">$224,159.63</td>
              <td className="py-3 text-[#A6A095]">Baseline OTA High</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#CFC7BA]">
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h3 className="font-serif text-lg text-[#D4B475]">$0 Cleaning Fee &amp; No US$3 Levy</h3>
          <p className="mt-1.5">
            Transparent all-in quotes: nightly accommodation + 13% Anguilla GenST + 10% Service Charge. No hidden cleaning fees or US$3 nightly levies.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h3 className="font-serif text-lg text-[#D4B475]">Direct Concierge &amp; Flexible Terms</h3>
          <p className="mt-1.5">
            Work directly with Vastward Ltd (stay@aquia.ai / +1 786-622-9479) for pre-arrival provisioning, AXA tarmac transfers, fine-dining chef bookings, and NDA requests.
          </p>
        </div>
        <div className="rounded-xl bg-[#131720] border border-white/10 p-5">
          <h3 className="font-serif text-lg text-[#D4B475]">Verified 5-Star Track Record</h3>
          <p className="mt-1.5">
            Read our verified 5-star guest reviews on Airbnb, Vrbo, and Booking.com — then book direct at aquia.ai to keep up to 16.9% in your pocket.
          </p>
        </div>
      </section>
    </EditorialLayout>
  );
}
