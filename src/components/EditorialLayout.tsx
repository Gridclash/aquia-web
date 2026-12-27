import Link from "next/link";
import { SITE, buildGuestyDeepLink } from "@/config/site";

export type FaqItem = { q: string; a: string };

export default function EditorialLayout({
  slug,
  eyebrow,
  title,
  intro,
  heroImage,
  ctaCheckIn,
  ctaCheckOut,
  ctaLabel,
  ctaHref,
  ctaButtonText,
  faqs,
  children,
}: {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: string;
  ctaCheckIn: string;
  ctaCheckOut: string;
  ctaLabel: string;
  ctaHref?: string;
  ctaButtonText?: string;
  faqs: FaqItem[];
  children: React.ReactNode;
}) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AQUIA Anguilla", item: SITE.domain },
      { "@type": "ListItem", position: 2, name: title, item: `${SITE.domain}/anguilla/${slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const deepLink = ctaHref || buildGuestyDeepLink(ctaCheckIn, ctaCheckOut, 10);
  const isMailto = deepLink.startsWith("mailto:");

  return (
    <main className="min-h-screen bg-[#0B0D10] text-[#F5F1E8] pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="border-b border-[#D4B475]/25 bg-[#0B0D10]/95 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <Link href="/" className="font-serif tracking-[0.28em] text-lg md:text-xl text-[#D4B475] shrink-0">AQUIA</Link>
          <div className="flex items-center gap-3 md:gap-4 text-xs uppercase tracking-widest text-[#C9C1B4]">
            <Link href="/" className="hover:text-[#D4B475] shrink-0">Home</Link>
            <Link href="/welcome" className="hidden md:inline hover:text-[#D4B475]">Compendium</Link>
            <Link href="/concierge" className="hidden sm:inline hover:text-[#D4B475]">Concierge</Link>
            <Link href="/trade" className="hidden md:inline hover:text-[#D4B475]">Brokers</Link>
            <a
              href={deepLink}
              target={isMailto ? undefined : "_blank"}
              rel={isMailto ? undefined : "noopener noreferrer"}
              className="px-3 py-1.5 rounded bg-[#D4B475] text-[#0B0D10] font-bold shrink-0 whitespace-nowrap"
            >
              {isMailto ? "Request Festive" : "Book Direct"}
            </a>
          </div>
        </div>
      </header>

      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={heroImage} alt={title} className="w-full h-full object-cover brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/35 to-transparent" />
        <div className="absolute bottom-8 inset-x-0 max-w-5xl mx-auto px-4">
          <div className="text-xs uppercase tracking-[0.25em] text-[#D4B475]">{eyebrow}</div>
          <h1 className="text-3xl md:text-5xl font-serif mt-2 max-w-4xl">{title}</h1>
        </div>
      </section>

      <article className="max-w-5xl mx-auto px-4 mt-8 space-y-10">
        <p className="text-base md:text-lg text-[#D8D1C4] leading-relaxed max-w-3xl">{intro}</p>

        {children}

        <section className="rounded-2xl border border-[#D4B475]/45 bg-[#131720] p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#D4B475]">Direct Booking Advantage (Save up to 17% vs. OTAs)</div>
            <h2 className="text-2xl font-serif mt-1">{ctaLabel}</h2>
            <p className="text-sm text-[#A6A095] mt-1">$0 Cleaning Fee &bull; +13% Anguilla GenST &amp; +10% Service Charge &bull; {isMailto ? "Private Concierge Contract (Vastward Ltd)" : "Direct Instant Quote on Guesty"}</p>
          </div>
          <a
            href={deepLink}
            target={isMailto ? undefined : "_blank"}
            rel={isMailto ? undefined : "noopener noreferrer"}
            className="px-6 py-3 rounded-lg bg-[#D4B475] text-[#0B0D10] text-sm font-bold uppercase tracking-wider hover:bg-[#e5c98e]"
          >
            {ctaButtonText || (isMailto ? "Request Concierge Contract →" : "Check Live Availability →")}
          </a>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-serif text-[#D4B475]">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-xl bg-[#131720] border border-white/10 p-5">
                <h3 className="font-serif text-lg text-white">{f.q}</h3>
                <p className="text-sm text-[#C9C1B4] mt-1.5 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <nav className="pt-6 border-t border-white/10">
          <div className="text-xs uppercase tracking-widest text-[#A6A095] mb-3">Explore More AQUIA Anguilla Guides</div>
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-wider">
            <Link href="/anguilla/festive-christmas-new-years-villa/" className="px-3 py-2 rounded-lg bg-[#151A23] border border-white/10 hover:border-[#D4B475]">Festive Xmas &amp; NYE</Link>
            <Link href="/anguilla/7-bedroom-oceanfront-estate/" className="px-3 py-2 rounded-lg bg-[#151A23] border border-white/10 hover:border-[#D4B475]">7-BR Oceanfront Estate</Link>
            <Link href="/anguilla/getting-here-sxm-to-axa/" className="px-3 py-2 rounded-lg bg-[#151A23] border border-white/10 hover:border-[#D4B475]">Getting Here (SXM &amp; AXA)</Link>
            <Link href="/anguilla/dining-beaches-concierge/" className="px-3 py-2 rounded-lg bg-[#151A23] border border-white/10 hover:border-[#D4B475]">Dining, Beaches &amp; Concierge</Link>
            <Link href="/guides/" className="px-3 py-2 rounded-lg bg-[#151A23] border border-white/10 hover:border-[#D4B475]">All 10 Guides</Link>
            <Link href="/trade/" className="px-3 py-2 rounded-lg bg-[#151A23] border border-[#D4B475]/40 text-[#D4B475]">Broker Portal</Link>
          </div>
        </nav>

        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E887E]">
          <span>AQUIA Anguilla &middot; West End &middot; Operated by Vastward Ltd.</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/" className="hover:text-[#D4B475]">Estate</Link>
            <Link href="/terms/" className="hover:text-[#D4B475]">Terms</Link>
            <Link href="/privacy/" className="hover:text-[#D4B475]">Privacy</Link>
            <a href={`mailto:${SITE.conciergeEmail}`} className="hover:text-[#D4B475]">{SITE.conciergeEmail}</a>
          </div>
        </footer>
      </article>
    </main>
  );
}
