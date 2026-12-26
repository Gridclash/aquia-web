import type { Metadata } from "next";
import "./globals.css";
import photosData from "@/data/photos.json";
import AquiaConciergeWidget from "@/components/AquiaConciergeWidget";
import AnalyticsTracker from "@/components/AnalyticsTracker";

const HERO_IMAGE = "/og/default.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://aquia.ai"),
  title: "AQUIA Anguilla | 7-Bedroom Oceanfront Estate, Spa & Cinema",
  description:
    "Book AQUIA direct at Aquia.ai and save up to 17% vs. OTAs — 15,000 sq. ft. 7-BR, 9.5-BA West End Anguilla oceanfront estate with 2 pools, spa, cinema & concierge.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "7 bedroom luxury oceanfront villa Anguilla",
    "AQUIA Anguilla",
    "West End Anguilla luxury estate",
    "ultra luxury villa Anguilla private spa cinema",
    "Anguilla villa direct booking",
    "Anguilla Christmas New Years luxury villa",
  ],
  openGraph: {
    title: "AQUIA Anguilla | 7-Bedroom Oceanfront Luxury Estate, Spa & Cinema",
    description:
      "15,000 sq. ft. 7-BR (6 Super-King suites + 1 private single), 9.5-BA West End Anguilla oceanfront estate sleeping 13 with 2 pools, sauna, cinema & concierge. Save up to 17% direct.",
    url: "https://aquia.ai/",
    type: "website",
    locale: "en_US",
    siteName: "AQUIA Anguilla",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "AQUIA Anguilla Oceanfront Infinity Pool Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AQUIA Anguilla | 7-Bedroom Oceanfront Luxury Estate",
    description:
      "Book direct at AQUIA Anguilla — 7 bedrooms (6 Super-King suites + 1 single), sleeps 13, 2 pools, private spa, cinema & 14-seat gazebo. Save up to 17% direct.",
    images: [HERO_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://aquia.ai/#website",
      url: "https://aquia.ai/",
      name: "AQUIA Anguilla",
      publisher: { "@id": "https://aquia.ai/#organization" },
    },
    {
      "@type": "Organization",
      "@id": "https://aquia.ai/#organization",
      name: "Vastward Ltd / AQUIA Anguilla",
      url: "https://aquia.ai/",
      email: "stay@aquia.ai",
      logo: "https://aquia.ai/og/default.png",
      sameAs: [
        "https://www.airbnb.com/rooms/1708775579000563410",
        "https://www.vrbo.com/5607088",
        "https://aquia.guestybookings.com/en/properties/6a3072a20fd07e001ca156ce",
      ],
    },
    {
      "@type": "VacationRental",
      "@id": "https://aquia.ai/#estate",
      name: "AQUIA Anguilla — Ultra-Luxury 7-Bedroom Oceanfront Estate, Spa & Cinema",
      description:
        "Newly unveiled 15,000 sq. ft. 7-bedroom (6 Super-King en-suite suites + 1 private single bedroom), 9.5-bathroom oceanfront estate sleeping 13 on a private point in West End, Anguilla with 360-degree ocean views, heated infinity pool, indoor cold spa pool & sauna, private cinema, gym, 14-seat oceanfront dining gazebo, commercial back-of-house chef's kitchen, complimentary daily continental breakfast, and 5-star concierge.",
      identifier: "aquia-anguilla-west-end-6a3072a20fd07e001ca156ce",
      url: "https://aquia.ai/",
      checkinTime: "15:00",
      checkoutTime: "11:00",
      image: photosData.photos.slice(0, 10).map((p) => (p.url.startsWith("http") ? p.url : `https://aquia.ai${p.url}`)),
      sameAs: [
        "https://www.airbnb.com/rooms/1708775579000563410",
        "https://www.vrbo.com/5607088",
        "https://aquia.guestybookings.com/en/properties/6a3072a20fd07e001ca156ce",
      ],
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://aquia.guestybookings.com/en/properties/6a3072a20fd07e001ca156ce",
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        result: {
          "@type": "LodgingReservation",
          name: "AQUIA Anguilla Direct Estate Reservation",
        },
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "The Arch 2640",
        addressLocality: "West End",
        addressRegion: "Anguilla",
        postalCode: "AI-2640",
        addressCountry: "AI",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 18.17087435,
        longitude: -63.162762,
      },
      containsPlace: {
        "@type": "Accommodation",
        numberOfBedrooms: 7,
        floorSize: { "@type": "QuantitativeValue", value: 15000, unitCode: "FTK" },
        numberOfBathroomsTotal: 9.5,
        occupancy: {
          "@type": "QuantitativeValue",
          value: 13,
        },
        bed: [
          { "@type": "BedDetails", numberOfBeds: 6, typeOfBed: "King" },
          { "@type": "BedDetails", numberOfBeds: 1, typeOfBed: "Single" },
        ],
        petsAllowed: true,
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "pool", value: true },
          { "@type": "LocationFeatureSpecification", name: "indoorPool", value: true },
          { "@type": "LocationFeatureSpecification", name: "heatedPool", value: true },
          { "@type": "LocationFeatureSpecification", name: "Complimentary Daily Breakfast Included", value: true },
          { "@type": "LocationFeatureSpecification", name: "Custom Smart Control & Room-Service Tablets in Every Room", value: true },
          { "@type": "LocationFeatureSpecification", name: "14 Sonos Multi-Room Sound Zones (Spotify & Apple Music)", value: true },
          { "@type": "LocationFeatureSpecification", name: "360-Degree Panoramic Ocean Views (West End / Anguilla Arch)", value: true },
          { "@type": "LocationFeatureSpecification", name: "Japanese Smart Bidet Toilets (Washlets)", value: true },
          { "@type": "LocationFeatureSpecification", name: "Ocean-View Guest Kitchen & Back-of-House Commercial Chef's Kitchen", value: true },
          { "@type": "LocationFeatureSpecification", name: "Resort-Caliber Luxury Bedding & Fine Linens", value: true },
          { "@type": "LocationFeatureSpecification", name: "5-Star Dedicated Concierge & Private Chef on Request", value: true },
          { "@type": "LocationFeatureSpecification", name: "In-Villa Massage & Beauty Treatments (Couples Massage Suite)", value: true },
          { "@type": "LocationFeatureSpecification", name: "Direct Coastal Snorkeling & Fishing + Private Boat Charters", value: true },
          { "@type": "LocationFeatureSpecification", name: "Private Sauna", value: true },
          { "@type": "LocationFeatureSpecification", name: "4 Living Rooms", value: true },
          { "@type": "LocationFeatureSpecification", name: "Private Gym with Pilates Reformer", value: true },
          { "@type": "LocationFeatureSpecification", name: "Home Cinema, Full Arcade Room, Bar & Pool Table", value: true },
          { "@type": "LocationFeatureSpecification", name: "4th-Floor Rooftop Bar & Sunset Dining Deck", value: true },
          { "@type": "LocationFeatureSpecification", name: "Charcoal Rotisserie & Gas BBQ Area", value: true },
          { "@type": "LocationFeatureSpecification", name: "14-Seat Oceanfront Dining Gazebo", value: true },
          { "@type": "LocationFeatureSpecification", name: "hotTub", value: true },
          { "@type": "LocationFeatureSpecification", name: "gymFitnessEquipment", value: true },
          { "@type": "LocationFeatureSpecification", name: "ac", value: true },
          { "@type": "LocationFeatureSpecification", name: "wifi", value: true },
          { "@type": "LocationFeatureSpecification", name: "kitchen", value: true },
          { "@type": "LocationFeatureSpecification", name: "outdoorGrill", value: true },
          { "@type": "LocationFeatureSpecification", name: "patio", value: true },
          { "@type": "LocationFeatureSpecification", name: "balcony", value: true },
          { "@type": "LocationFeatureSpecification", name: "tv", value: true },
          { "@type": "LocationFeatureSpecification", name: "washerDryer", value: true },
          { "@type": "LocationFeatureSpecification", name: "beachAccess", value: true },
        ],
      },
      priceRange: "$5,800 – $22,000 USD / night",
      provider: { "@id": "https://aquia.ai/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="travertine">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="aq-bg aq-ink font-sans antialiased selection:bg-[#C9A96E]/30">
        {children}
        <AquiaConciergeWidget />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
