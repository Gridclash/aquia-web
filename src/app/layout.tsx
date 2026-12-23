import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import photosData from "@/data/photos.json";
import AquiaConciergeWidget from "@/components/AquiaConciergeWidget";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const HERO_IMAGE = "/og/default.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://aquia.ai"),
  title: "AQUIA Anguilla | 15,000 sq. ft. Oceanfront Smart Estate — West End, Anguilla",
  description:
    "Book AQUIA direct at Aquia.ai and save up to 20% vs. OTAs — a 15,000 sq. ft. 7-bedroom, 9.5-bathroom two-building oceanfront smart estate in West End, Anguilla with 360-degree panoramic views, in-room portrait control tablets, 14 Sonos zones, Japanese smart toilets, 2 private pools (heated infinity pool + indoor cold-plunge & sauna), cinema, Technogym, daily breakfast & 5-star concierge.",
  keywords: [
    "7 bedroom luxury oceanfront villa Anguilla",
    "AQUIA Anguilla",
    "West End Anguilla luxury estate",
    "ultra luxury villa Anguilla private spa cinema",
    "Anguilla villa direct booking",
    "Anguilla Christmas New Years luxury villa",
  ],
  openGraph: {
    title: "AQUIA Anguilla | 7-Bedroom Oceanfront Luxury Villa, Spa & Cinema",
    description:
      "360-degree oceanfront estate in Anguilla's West End. 7 bedrooms (6 Super-King en-suite suites + 1 private single bedroom), 9.5 baths, sleeps 13, 2 Private Pools & Wellness Spa: 1 outdoor heated oceanfront infinity pool + 1 indoor spa cold-plunge pool paired with a private sauna, Couples Massage Suite & Large Ocean-View Balcony, private spa & sauna, cinema & concierge. Pets welcome with prior approval. Book direct and save 15%–18% vs. OTAs.",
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
    title: "AQUIA Anguilla | 7-Bedroom Oceanfront Luxury Villa",
    description:
      "Book direct at AQUIA Anguilla — 7 bedrooms (6 Super-King suites + 1 private single bedroom), sleeps 13, private spa, cinema & 4 dining experiences. Zero OTA fees.",
    images: [HERO_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VacationRental",
  name: "AQUIA Anguilla — Ultra-Luxury 7-Bedroom Oceanfront Villa, Spa & Cinema",
  description:
    "Newly unveiled 7-bedroom (6 Super-King en-suite suites + 1 private single bedroom), 9.5-bathroom oceanfront luxury estate sleeping 13 in Anguilla's West End with 360-degree sunrise-to-sunset ocean views, 2 Private Pools & Wellness Spa: 1 outdoor heated oceanfront infinity pool + 1 indoor spa cold-plunge pool paired with a private sauna, Couples Massage Suite & Large Ocean-View Balcony, full-service spa with cold plunge and sauna, private cinema, fitness studio, four distinct dining experiences, and dedicated concierge.",
  identifier: "aquia-anguilla-west-end-6a3072a20fd07e001ca156ce",
  url: "https://aquia.guestybookings.com/en/properties/6a3072a20fd07e001ca156ce",
  image: photosData.photos.slice(0, 10).map((p) => p.url),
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
      {
        "@type": "BedDetails",
        numberOfBeds: 6,
        typeOfBed: "King",
      },
      {
        "@type": "BedDetails",
        numberOfBeds: 1,
        typeOfBed: "Single",
      },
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
      { "@type": "LocationFeatureSpecification", name: "State-of-the-Art Gourmet Appliances", value: true },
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
  provider: {
    "@type": "Organization",
    name: "Vastward Ltd / AQUIA Concierge",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="travertine" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="aq-bg aq-ink font-sans antialiased selection:bg-[#C9A96E]/30">
        {children}
        <AquiaConciergeWidget />
      </body>
    </html>
  );
}
