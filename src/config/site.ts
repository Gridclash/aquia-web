export const SITE = {
  name: "AQUIA",
  fullTitle: "AQUIA | 15,000 sq. ft. Oceanfront Smart Estate — West End, Anguilla",
  operator: "Vastward Ltd",
  listingId: "6a3072a20fd07e001ca156ce",
  identifier: "aquia-anguilla-west-end-6a3072a20fd07e001ca156ce",
  domain: "https://aquia.ai",
  bookingEngineBase: "https://aquia.guestybookings.com/en/properties/6a3072a20fd07e001ca156ce",
  conciergeEmail: "seascapeanguilla@gmail.com",
  conciergePhone: "+1 (786) 622-9479",
  conciergeWhatsApp:
    "https://wa.me/17866229479?text=Hello%20AQUIA%20Concierge%20%E2%80%94%20I%20would%20like%20to%20inquire%20about%20AQUIA%20Anguilla.",
  icalLabel:
    "Guesty Pro Live PMS / iCal Sync (available on verified trade request via seascapeanguilla@gmail.com)",
  coordinatesLabel: "18°10'N · 63°09'W · WEST END, ANGUILLA",
  directSavingsHeadline: "Save up to 20% by Booking Direct",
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
    infinityHero: "https://assets.guesty.com/f/A1SU01M9KQCYCKB1RR7BXBMDG1YDVE/v1",
    infinityHorizon: "https://assets.guesty.com/f/A1SU01M9KQD3ZS993972SG4596WHSE/v1",
    rooftopDining: "https://assets.guesty.com/f/A1SU01M9KQDCXK00A4M3P6SMBS79PF/v1",
    primarySuite: "https://assets.guesty.com/f/A1SU01M9KQCVVKVYJKN22ESC5JYB2R/v1",
    outdoorLiving: "https://assets.guesty.com/f/A1SU01M9KQDA0F5R37SYJ6YDBJ5XCH/v1",
    spaPlunge: "/photos/indoor-spa-yoga-plunge.jpg",
    diningGazebo: "/photos/oceanfront-dining-gazebo.jpg",
    sunDeck: "/photos/oceanfront-sun-deck.jpg",
    roofYoga: "/photos/rooftop-oceanfront-yoga-deck.jpg",
    hangingChairs: "/photos/shaded-hanging-chair-terrace.jpg",
    kitchen: "https://assets.guesty.com/f/A1SU01M9KQP01NK5XJMAJQC48R5CHC/v1",
    terraceDining: "https://assets.guesty.com/f/A1SU01M9KQDFTK8NZT7WBQYMS0Z2QG/v1",
    sauna: "https://assets.guesty.com/f/A1SU01M9KQ87Q09RE5GD7PS9SKM6TH/v1",
    gym: "https://assets.guesty.com/f/A1SU01M9KQDJ8V3ANRZQ6CF9W06XHD/v1",
    suite2: "https://assets.guesty.com/f/A1SU01M9KQCV0FS0H3HANDETR5PC34/v1",
    suite3: "https://assets.guesty.com/f/A1SU01M9KQCY6T0H71V13SSCR939TA/v1",
    suite4: "https://assets.guesty.com/f/A1SU01M9KQD30FVSR823VWWFHRDN3B/v1",
    suite5: "https://assets.guesty.com/f/A1SU01M9KQDE71757QEZ7Y3N9E9JDV/v1",
    bath2: "https://assets.guesty.com/f/A1SU01M9KQDR8RW03QV43M4X7PRVBZ/v1",
    cinema: "https://assets.guesty.com/f/A1SU01M9KQD3JVQ7ZW6WHVDB6HDDAM/v1",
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
