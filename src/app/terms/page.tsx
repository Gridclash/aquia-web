import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Booking Terms & Rental Conditions | AQUIA Anguilla — Vastward Ltd",
  description:
    "Direct booking terms, taxes, service charge, refundable security deposit, and house guidelines for AQUIA Anguilla, operated by Vastward Ltd.",
  alternates: { canonical: "/terms/" },
  openGraph: {
    title: "Booking Terms & Rental Conditions | AQUIA Anguilla",
    description:
      "Direct booking terms, taxes, service charge, refundable security deposit, and house guidelines for AQUIA Anguilla, operated by Vastward Ltd.",
    url: "https://aquia.ai/terms/",
    images: ["/og/default.png"],
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#141517] py-12 px-6">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="flex items-center justify-between border-b border-[#141517]/15 pb-4">
          <Link href="/" className="font-serif tracking-[0.28em] text-xl text-[#9C7A3C]">
            AQUIA
          </Link>
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#525760] hover:text-[#141517]"
          >
            Back to Estate
          </Link>
        </div>

        <header className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9C7A3C]">
            Direct Reservation Conditions · Vastward Ltd
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-[#141517]">Booking Terms &amp; Conditions</h1>
          <p className="text-xs font-mono text-[#525760]">Effective December 2026 · Operator: {SITE.operator}</p>
        </header>

        <section className="space-y-4 text-sm leading-relaxed text-[#2C2E33]">
          <p>
            These terms govern direct reservations at <strong>AQUIA Anguilla</strong> (The Arch 2640, West End, AI-2640,
            Anguilla), operated by <strong>{SITE.operator}</strong>. All direct reservations are subject to an executed
            Estate Rental Agreement provided upon confirmation.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">1. Rates, Taxes &amp; Service Charge</h2>
          <p>
            Published direct rates are per-night Accommodation in USD with <strong>$0 cleaning fee</strong>. Direct
            stays are subject to <strong>13% Anguilla General Services Tax (GenST)</strong> and{" "}
            <strong>10% Service Charge</strong> (23% non-compounding total). Direct USD bank wire settlements receive a{" "}
            <strong>2% accommodation privilege</strong>.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">2. Check-In, Check-Out &amp; Occupancy</h2>
          <p>
            Check-in is <strong>15:00 (3:00 PM AST)</strong> and check-out is <strong>11:00 (11:00 AM AST)</strong>.
            Maximum overnight occupancy is strictly <strong>13 guests</strong> across 7 bedrooms (6 Super-King en-suite
            suites + 1 private single bedroom). First bookable check-in for the full 7-bedroom estate is{" "}
            <strong>January 15, 2027</strong>.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">3. Refundable Damage Hold</h2>
          <p>
            A <strong>$3,000 USD refundable security deposit hold</strong> is authorized{" "}
            <strong>3 days prior to check-in</strong> and released following post-departure estate inspection.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">4. Cancellation, Festive Policy &amp; Advisor Parity</h2>
          <p>
            Standard direct reservations carry a <strong>Strict 60-day cancellation policy</strong> (full refund of
            accommodation if cancelled at least 60 days prior to arrival). <strong>Festive stays (Christmas Dec 18–26
            and New Year&apos;s Dec 26–Jan 3)</strong> are <strong>Request to Book</strong> by private concierge
            contract (7-night standard minimum; flexible 5+ night stays considered on direct request; custom milestone
            terms specified in your Estate Rental Agreement). Vetted travel advisors earn{" "}
            <strong>10% commission included inside published aquia.ai parity rates</strong>. Comprehensive travel and
            hurricane cancellation insurance is strongly recommended for all Caribbean stays.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">5. Pets, Dining &amp; House Guidelines</h2>
          <p>
            <strong>Pets are allowed on request</strong> with prior written approval from Vastward Ltd. Complimentary
            daily continental breakfast is included; year-round in-house chef menu, room service, kids menu, and drinks
            are billed pay-per-order via in-room tablets or staff; fine-dining gastronomic chef service is available on
            request. No indoor smoking and no unauthorized events without prior written approval.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">6. Contact</h2>
          <p>
            For contract copies, escrow/wire verification, or travel advisor terms, contact{" "}
            <strong>{SITE.operator}</strong> at{" "}
            <a href={`mailto:${SITE.conciergeEmail}`} className="underline text-[#9C7A3C]">
              {SITE.conciergeEmail}
            </a>{" "}
            or <strong>{SITE.conciergePhone}</strong>.
          </p>
        </section>
      </div>
    </main>
  );
}
