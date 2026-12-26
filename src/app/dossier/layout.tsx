import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AQUIA Anguilla Estate Dossier, Suite Layout & Direct Rates",
  description:
    "Printable estate dossier for AQUIA Anguilla — 7 bedrooms (6 Super-King + 1 single), 9.5 baths, 15,000 sq. ft. specs, and 2027–2029 direct seasonal rates.",
  alternates: {
    canonical: "/dossier",
  },
  openGraph: {
    title: "AQUIA Anguilla Estate Dossier & 2027–2029 Direct Rates",
    description:
      "Full 7-bedroom oceanfront estate dossier, bedroom plan, and 2027–2029 direct rates for West End, Anguilla.",
    url: "https://aquia.ai/dossier",
    images: ["/og/default.png"],
  },
};

export default function DossierLayout({ children }: { children: React.ReactNode }) {
  return children;
}
