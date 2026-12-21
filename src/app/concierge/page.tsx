import type { Metadata } from "next";
import ConciergeBuilder from "@/components/ConciergeBuilder";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Pre-Arrival Concierge & Stay Designer | AQUIA Anguilla (Complimentary Daily Breakfast Included • 4 Living Rooms • 2 Pools & Sauna • Cinema/Arcade/Bar • Rooftop Bar • Charcoal Rotisserie & Gas BBQ)",
  description:
    "Curate your private AXA jet arrival or SXM sea shuttle, four oceanfront dining venues, private chef menus, villa bar provisioning, in-villa spa, and yacht charters at AQUIA Anguilla.",
};

const conciergeJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AQUIA Anguilla Private Estate Concierge",
  provider: { "@type": "Organization", name: SITE.operator },
  areaServed: "Anguilla",
  url: `${SITE.domain}/concierge`,
};

export default function ConciergePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(conciergeJsonLd) }} />
      <ConciergeBuilder />
    </>
  );
}
