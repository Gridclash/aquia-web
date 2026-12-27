import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | AQUIA Anguilla — Vastward Ltd",
  description: "Privacy Policy for AQUIA Anguilla (aquia.ai), operated by Vastward Ltd.",
  alternates: { canonical: "/privacy/" },
  openGraph: {
    title: "Privacy Policy | AQUIA Anguilla",
    description: "Privacy Policy for AQUIA Anguilla (aquia.ai), operated by Vastward Ltd.",
    url: "https://aquia.ai/privacy/",
    images: ["/og/default.png"],
  },
};

export default function PrivacyPage() {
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
            Legal &amp; Guest Discretion · Vastward Ltd
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-[#141517]">Privacy Policy</h1>
          <p className="text-xs font-mono text-[#525760]">Effective December 2026 · Operator: {SITE.operator}</p>
        </header>

        <section className="space-y-4 text-sm leading-relaxed text-[#2C2E33]">
          <p>
            <strong>AQUIA Anguilla</strong> (<code>https://aquia.ai</code>) is owned and operated by{" "}
            <strong>{SITE.operator}</strong>, The Arch 2640, West End, AI-2640, Anguilla. We respect the privacy and
            discretion of every guest, family office, executive assistant, and travel advisor.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">1. Information We Collect</h2>
          <p>
            When you submit a direct stay inquiry, pre-arrival concierge brief, or reservation through{" "}
            <code>aquia.ai</code> or our Guesty Pro direct booking engine, we collect only the details you provide:
            name, email address, phone number, preferred stay dates, party composition, arrival/transfer details, and
            concierge preferences.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">2. Privacy-First Website Analytics</h2>
          <p>
            We use anonymized Google Analytics 4 (with IP anonymization enabled) to measure general site performance and
            outbound booking clicks. URL query parameters (such as shareable bedroom-planner guest labels) are
            automatically stripped before any analytics event is recorded so personal guest names are never transmitted
            to analytics providers.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">3. How We Use Your Information</h2>
          <p>
            Your details are used solely to respond to your inquiry, issue reservation agreements and wire/card
            settlement instructions, coordinate transfers and in-villa concierge services, and comply with Anguilla
            immigration and hospitality regulations. We never sell, rent, or broker guest data to third parties.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">4. Payment &amp; Wire Security</h2>
          <p>
            Card reservations are processed via our PCI-compliant payment processor through Guesty Pro. For direct USD
            bank wire settlements, official Vastward Ltd wire instructions are issued exclusively from{" "}
            <strong>{SITE.conciergeEmail}</strong> and should always be verified by phone at{" "}
            <strong>{SITE.conciergePhone}</strong> before sending funds.
          </p>

          <h2 className="font-serif text-xl text-[#141517] pt-2">5. Discretion, NDAs &amp; Data Requests</h2>
          <p>
            Mutual non-disclosure agreements (NDAs) are available on request for principal stays. To request access,
            correction, or deletion of your inquiry data, contact{" "}
            <a href={`mailto:${SITE.conciergeEmail}`} className="underline text-[#9C7A3C]">
              {SITE.conciergeEmail}
            </a>{" "}
            or call {SITE.conciergePhone}.
          </p>
        </section>
      </div>
    </main>
  );
}
