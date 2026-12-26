export const SITE = {
  name: "AQUIA",
  fullTitle: "AQUIA | 15,000 sq. ft. Oceanfront Smart Estate — West End, Anguilla",
  operator: "Vastward Ltd",
  listingId: "6a3072a20fd07e001ca156ce",
  identifier: "aquia-anguilla-west-end-6a3072a20fd07e001ca156ce",
  domain: "https://aquia.ai",
  bookingEngineBase: "https://aquia.guestybookings.com/en/properties/6a3072a20fd07e001ca156ce",
  conciergeEmail: "stay@aquia.ai",
  conciergePhone: "+1 (786) 622-9479",
  conciergeWhatsApp:
    "https://wa.me/17866229479?text=Hello%20AQUIA%20Concierge%20%E2%80%94%20I%20would%20like%20to%20inquire%20about%20AQUIA%20Anguilla.",
  icalLabel:
    "Guesty Pro Live PMS / iCal Sync (available on verified trade request via stay@aquia.ai)",
  coordinatesLabel: "18°10'N · 63°09'W · WEST END, ANGUILLA",
  directSavingsHeadline: "Save up to 17% by Booking Direct",
  address: {
    street: "The Arch 2640",
    locality: "West End",
    region: "Anguilla",
    postalCode: "AI-2640",
    country: "AI",
  },
  geo: {
    latitude: 18.17087435,
    longitude: -63.162762,
  },
  photos: {
    infinityHero: "/images/estate/eff976d61274.webp",
    infinityHorizon: "/images/estate/91d37769e412.webp",
    rooftopDining: "/images/estate/38d48ce1a937.webp",
    primarySuite: "/images/estate/558ab07e9303.webp",
    outdoorLiving: "/images/estate/8abcb1857ee5.webp",
    spaPlunge: "/photos/indoor-spa-yoga-plunge.jpg",
    diningGazebo: "/photos/oceanfront-dining-gazebo.jpg",
    sunDeck: "/photos/oceanfront-sun-deck.jpg",
    roofYoga: "/photos/rooftop-oceanfront-yoga-deck.jpg",
    hangingChairs: "/photos/shaded-hanging-chair-terrace.jpg",
    kitchen: "/images/estate/f7dc01245506.webp",
    terraceDining: "/images/estate/02b805a86b0a.webp",
    sauna: "/images/estate/5a5409d9acd4.webp",
    gym: "/images/estate/a444325053fe.webp",
    suite2: "/images/estate/5e433a96cb15.webp",
    suite3: "/images/estate/b1b13006e84a.webp",
    suite4: "/images/estate/4ae76c5d4c1c.webp",
    suite5: "/images/estate/35f10be26b0d.webp",
    bath2: "/images/estate/512de84c72ee.webp",
    cinema: "/images/estate/1f3fa521c501.webp",
  },
};

export function buildGuestyDeepLink(checkIn: string, checkOut: string, guests: number): string {
  const g = Math.max(1, Math.min(13, Math.round(guests || 10)));
  const params = new URLSearchParams({
    minOccupancy: String(g),
    checkIn,
    checkOut,
    adults: String(g),
  });
  return `${SITE.bookingEngineBase}?${params.toString()}`;
}
