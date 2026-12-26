import type { Metadata } from "next";
import ConciergeBuilder from "@/components/ConciergeBuilder";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Pre-Arrival Concierge & Stay Designer | AQUIA Anguilla",
  description:
    "Curate private AXA jet arrivals, SXM VIP sea shuttles, private chef menus, 14-seat gazebo dining, in-villa spa, and yacht charters at AQUIA Anguilla.",
  alternates: {
    canonical: "/concierge",
  },
  openGraph: {
    title: "Pre-Arrival Concierge & Stay Designer | AQUIA Anguilla",
    description:
      "Design your private jet arrival, chef dining, spa treatments, and boat charters at AQUIA Anguilla.",
    url: "https://aquia.ai/concierge",
    images: ["/og/default.png"],
  },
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
