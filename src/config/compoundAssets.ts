import { SITE } from "./site";
import photosData from "@/data/photos.json";

const photoUrl = (idx1Based: number) =>
  photosData.photos[idx1Based - 1]?.url || photosData.photos[0].url;

export type LevelGalleryItem = {
  url: string;
  caption: string;
};

export type CompoundLevel = {
  id: string;
  buildingId: "main-residence" | "wellness-pavilion";
  levelNumber: number;
  shortLabel: string;
  title: string;
  elevationLabel: string;
  summary: string;
  highlights: string[];
  image: string;
  gallery: LevelGalleryItem[];
  floorplanImage?: string;
  floorplanPdf?: string;
  tour360SceneId?: string;
};

export type CompoundBuilding = {
  id: "main-residence" | "wellness-pavilion";
  name: string;
  subtitle: string;
  levelsCount: number;
  description: string;
};

export type Scene360 = {
  id: string;
  title: string;
  buildingId: "main-residence" | "wellness-pavilion";
  levelId: string;
  equirectangularUrl: string;
  initialYaw?: number;
  hotspots?: {
    targetSceneId: string;
    label: string;
    yaw: number;
    pitch: number;
  }[];
};

export const COMPOUND_BUILDINGS: CompoundBuilding[] = [
  {
    id: "main-residence",
    name: "Structure 01 — The 4-Level Main Residence",
    subtitle: "360° Oceanfront Panoramas · Suites · Heated Infinity Pool · Rooftop Sky Deck",
    levelsCount: 4,
    description:
      "Rising four sculpted limestone-and-glass levels directly above the turquoise waters of West End, the Main Residence pairs expansive oceanfront living and four distinct dining venues with elevated sunset vantage points.",
  },
  {
    id: "wellness-pavilion",
    name: "Structure 02 — The 2-Level Wellness, Entertainment & Guest Pavilion",
    subtitle: "Private Spa · Indoor Cold Spa Pool & Sauna · Cinema · Arcade · Technogym · Guest Privacy",
    levelsCount: 2,
    description:
      "A dedicated two-level sanctuary connected by landscaped coastal walkways — engineered so late-night cinema screenings, spa rituals, and early-morning workouts remain acoustically isolated from the sleeping suites.",
  },
];

export const COMPOUND_LEVELS: CompoundLevel[] = [
  {
    id: "main-l4",
    buildingId: "main-residence",
    levelNumber: 4,
    shortLabel: "L4 · Rooftop Sky Deck",
    title: "Fourth-Floor Rooftop Bar & 360° Sunset Dining Deck",
    elevationLabel: "+38 FT ABOVE WATERLINE",
    summary:
      "Anguilla's most dramatic private elevated perch — covered open-air dining four stories above the sea with a full wet bar, sunset lounge, and 360° ocean views across the water on 3 sides and across the island to the sea on the 4th.",
    highlights: [
      "Covered 360° sunrise-to-sunset dining pavilion & wet bar",
      "Dedicated Sonos rooftop acoustic zone & architectural night lighting",
      "Direct sightlines over The Arch and West End turquoise reefs",
    ],
    image: SITE.photos.roofYoga,
    gallery: [
      { url: SITE.photos.roofYoga, caption: "360° Rooftop Yoga & Wellness Deck" },
      { url: photoUrl(1), caption: "4th-Floor Covered Rooftop Sunset Dining" },
      { url: photoUrl(21), caption: "Fourth-Floor Rooftop Living Room" },
      { url: photoUrl(22), caption: "Rooftop Wet Bar with 360° Sea Views" },
      { url: photoUrl(27), caption: "Rooftop Sunset Lounge Deck" },
    ],
  },
  {
    id: "main-l3",
    buildingId: "main-residence",
    levelNumber: 3,
    shortLabel: "L3 · Primary Ocean Suites",
    title: "Primary Oceanfront Sanctuary & Upper Super-King Suites",
    elevationLabel: "+26 FT ABOVE WATERLINE",
    summary:
      "Elevated super-king luxury en-suite sanctuaries with private living lounges, sculptural soaking tubs, Japanese smart bidet toilets, automated blackout shading, and portrait wall control tablets.",
    highlights: [
      "Primary Suite with private salon, double-bathtub en-suite & wraparound terrace",
      "Additional elevated Super-King en-suite sanctuaries with panoramic glass",
      "In-room portrait smart tablet for lighting, climate, shades & room service",
    ],
    image: SITE.photos.primarySuite,
    gallery: [
      { url: photoUrl(4), caption: "Primary Oceanfront Suite & Private Salon" },
      { url: photoUrl(5), caption: "Primary Suite Double-Bathtub En-Suite" },
      { url: photoUrl(12), caption: "Ocean-View King Suite with Stone Bathtub" },
      { url: photoUrl(13), caption: "King Suite with Private Ocean Balcony" },
      { url: photoUrl(16), caption: "En-Suite Dressing Suite & Bath" },
    ],
  },
  {
    id: "main-l2",
    buildingId: "main-residence",
    levelNumber: 2,
    shortLabel: "L2 · Infinity Pool & Great Room",
    title: "Heated Oceanfront Infinity Pool, Culinary Hub & 14-Seat Gazebo",
    elevationLabel: "+14 FT ABOVE WATERLINE",
    summary:
      "The architectural heart of AQUIA — seamless indoor-outdoor flow from the fully appointed ocean-view guest kitchen & bar and outdoor living room onto the heated infinity pool deck and 14-seat waterfront gazebo, backed by a separate back-of-house commercial-grade chef's kitchen.",
    highlights: [
      "Heated oceanfront infinity pool & sun terrace overlooking the Caribbean",
      "14-seat louvered oceanfront dining gazebo + charcoal rotisserie & gas BBQ",
      "Ocean-view guest kitchen & bar + separate back-of-house commercial-grade chef's kitchen",
    ],
    image: SITE.photos.sunDeck,
    gallery: [
      { url: SITE.photos.sunDeck, caption: "Oceanfront Sun Deck & Champagne Loungers" },
      { url: SITE.photos.diningGazebo, caption: "14-Seat Oceanfront Covered Dining Gazebo" },
      { url: photoUrl(9), caption: "Heated Oceanfront Infinity Pool & Terrace" },
      { url: photoUrl(6), caption: "Outdoor Living Room & Poolside Lounge" },
      { url: photoUrl(7), caption: "Ocean-View Guest Kitchen Opening to Pool Deck" },
      { url: photoUrl(32), caption: "Shaded Coastal Hanging-Chair Terrace" },
    ],
  },
  {
    id: "main-l1",
    buildingId: "main-residence",
    levelNumber: 1,
    shortLabel: "L1 · Coastal Suites & Sea Access",
    title: "Lower Ocean Suites, Private Single & Direct Coastal Entry",
    elevationLabel: "SEA LEVEL TERRACE",
    summary:
      "Quiet coastal-level bedroom retreats including Super-King en-suites and AQUIA's dedicated private single bedroom, plus direct access toward West End snorkeling and coastal fishing rocks.",
    highlights: [
      "Super-King coastal en-suites + 1 private single bedroom (7 Bedrooms / 9.5 Bathrooms total)",
      "Whisper-quiet central climate control & resort-caliber fine linens",
      "Direct coastal snorkeling & fishing access with outdoor rinse terrace",
    ],
    image: SITE.photos.suite4,
    gallery: [
      { url: photoUrl(14), caption: "Poolside King Suite Opening to Deck" },
      { url: photoUrl(15), caption: "Coastal En-Suite King Bedroom" },
      { url: photoUrl(25), caption: "Ground Floor Coastal Living Room" },
      { url: photoUrl(20), caption: "Panoramic Oceanfront Sea-Level Terrace" },
    ],
  },
  {
    id: "wellness-l2",
    buildingId: "wellness-pavilion",
    levelNumber: 2,
    shortLabel: "L2 · Spa, Indoor Cold Pool & Gym",
    title: "Private Wellness Spa, Indoor Cold Spa Pool, Sauna & Technogym",
    elevationLabel: "PAVILION UPPER LEVEL",
    summary:
      "A private five-star wellness clinic inside your compound: indoor cold spa pool paired with a Finnish dry sauna, couples massage suite, large ocean-view balcony, and Technogym studio with Pilates reformer.",
    highlights: [
      "indoor cold spa pool + private Finnish sauna & couples massage suite",
      "Technogym cardio & strength studio with Pilates reformer",
      "Dedicated recovery lounge & ocean-breeze wellness balcony",
    ],
    image: SITE.photos.spaPlunge,
    gallery: [
      { url: SITE.photos.spaPlunge, caption: "Indoor Spa Sanctuary, Indoor Cold Spa Pool & Zen Yoga" },
      { url: photoUrl(10), caption: "Private Indoor Cold Spa Pool & Couples Massage" },
      { url: photoUrl(11), caption: "Private Finnish Sauna & indoor cold spa pool" },
      { url: photoUrl(24), caption: "Air-Conditioned Technogym & Pilates Studio" },
    ],
  },
  {
    id: "wellness-l1",
    buildingId: "wellness-pavilion",
    levelNumber: 1,
    shortLabel: "L1 · Cinema, Arcade & Lounge",
    title: "Private Cinema, Full Arcade Room, Bar & Pool Table",
    elevationLabel: "PAVILION LOWER LEVEL",
    summary:
      "Acoustically tuned evening entertainment pavilion built for multi-generational gatherings — tiered private cinema, full arcade, custom wet bar, and championship pool table completely separated from the bedrooms.",
    highlights: [
      "Private tiered home cinema with surround sound & blackout acoustics",
      "Full arcade room, custom evening bar & billiards lounge",
      "Independent Sonos zones & Obsidian Night lighting scenes",
    ],
    image: SITE.photos.cinema,
    gallery: [
      { url: photoUrl(18), caption: "Private Tiered Cinema with Electric Recliners" },
      { url: photoUrl(26), caption: "Private Arcade & Games Lounge" },
      { url: photoUrl(17), caption: "Championship Billiard Table & Evening Wet Bar" },
      { url: photoUrl(23), caption: "Private Two-Story Pavilion Guest Suite" },
    ],
  },
];

// Phase 2 Plug-and-Play 360° Scenes Manifest
// Drop equirectangular 4096x2048 or 8192x4096 WebP/JPG files into /public/360/
// and add entries here to automatically unlock "Launch 360° Walkaround" buttons.
export const SCENES_360: Scene360[] = [];
