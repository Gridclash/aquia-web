"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import photosData from "@/data/photos.json";
import { SITE } from "@/config/site";
import ElevationExplorer from "@/components/ElevationExplorer";
import SmartEstateShowcase from "@/components/SmartEstateShowcase";
import RateExplorer from "@/components/RateExplorer";
import PhotoGallery from "@/components/PhotoGallery";
import ConciergeDrawer from "@/components/ConciergeDrawer";
import PortalZoomHero from "@/components/PortalZoomHero";
import { AquiaBrassSign } from "@/components/AquiaBrassSign";
import TiltPanImage from "@/components/TiltPanImage";
import BedroomPlanner from "@/components/BedroomPlanner";

const photos = photosData.photos;
const p = (idx1Based: number) => photos[idx1Based - 1]?.url || photos[0].url;

const SUITES = [
  {
    title: "Primary Oceanfront Sanctuary",
    detail: "Super-King · Private lounge · Double-bathtub en-suite · Panoramic terrace",
    image: p(4),
  },
  {
    title: "Stone-Bathtub Ocean Suite",
    detail: "Super-King · Sculptural soaking tub · Blackout shades · Suite tablet",
    image: p(12),
  },
  {
    title: "Private Balcony Sea Suite",
    detail: "Super-King · Private sea balcony · Rain shower · Whisper climate",
    image: p(13),
  },
  {
    title: "Pool Deck Walk-Out Suite",
    detail: "Super-King · Direct walk-out to heated infinity pool terrace",
    image: p(14),
  },
  {
    title: "Upper Residence King Suite",
    detail: "Super-King · Elevated West End views · Walk-in dressing room",
    image: p(16),
  },
  {
    title: "Coastal Retreat King Suite",
    detail: "Super-King · Fine linens · Japanese smart toilet · En-suite bath",
    image: p(15),
  },
  {
    title: "Private Single Bedroom",
    detail: "Dedicated private single room — ideal for solo guest, teen, or assistant",
    image: p(23),
  },
];

const DINING = [
  {
    name: "14-Seat Oceanfront Gazebo",
    desc: "Waterfront signature dining with automated roof louvers and retractable wind shades.",
    image: SITE.photos.diningGazebo,
  },
  {
    name: "4th-Floor Rooftop Sunset Deck",
    desc: "Covered open-air dining and wet bar four stories above the Caribbean Sea.",
    image: p(1),
  },
  {
    name: "Poolside Breakfast Terrace",
    desc: "Complimentary daily continental breakfast (fresh croissants, pastries & coffee) served steps from the heated infinity pool.",
    image: p(6),
  },
  {
    name: "Ocean-View Guest Kitchen & Bar",
    desc: "Guest-ready oceanfront kitchen & bar — backed by a separate commercial chef's kitchen with a year-round in-house chef (pay-per-order room service, house & kids menu, and drinks via in-room tablets or staff) plus a fine-dining gastronomic chef on request.",
    image: p(7),
  },
];

export default function HomePage() {
  const [advisorMode, setAdvisorMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerDates, setDrawerDates] = useState({ checkIn: "2027-01-10", checkOut: "2027-01-15" });
  const [scrolled, setScrolled] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const interludeRef = useRef<HTMLDivElement | null>(null);
  const interludeImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("advisor") === "1") setAdvisorMode(true);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "travertine");
  }, []);

  // Subtle GPU parallax on the mid-page Rooftop Sunset interlude + header scroll state
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    const updateParallax = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setScrolledPastHero(y > Math.max(540, window.innerHeight * 0.78));

      if (!prefersReduced && interludeRef.current && interludeImgRef.current) {
        const rect = interludeRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.top < vh && rect.bottom > 0) {
          const progress = (vh - rect.top) / (vh + rect.height);
          const shift = (progress - 0.5) * 90;
          const scale = 1.12 + progress * 0.14;
          interludeImgRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        }
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const openDrawer = (defaults?: { checkIn?: string; checkOut?: string }) => {
    if (defaults?.checkIn && defaults?.checkOut) {
      setDrawerDates({ checkIn: defaults.checkIn, checkOut: defaults.checkOut });
    }
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full aq-bg aq-ink pb-20 md:pb-0">
      {/* Ultra-Clean Floating Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "border-b aq-border backdrop-blur-md" : "bg-gradient-to-b from-black/60 to-transparent"
        }`}
        style={scrolled ? { backgroundColor: "var(--aq-nav-bg)" } : undefined}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6 py-4">
          <a href="#" aria-label="AQUIA Ocean Villa & Spa" className="flex items-center">
            <img
              src={scrolled ? "/brand/aquia-logo-gold-lightbg.png" : "/brand/aquia-wordmark-gold.png"}
              alt="AQUIA"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.18em] text-[#F3EFE6]/80">
            <a href="#compound" className={`transition hover:text-[#C9A96E] ${scrolled ? "aq-muted" : ""}`}>Estate</a>
            <a href="#suites" className={`transition hover:text-[#C9A96E] ${scrolled ? "aq-muted" : ""}`}>Suites</a>
            <a href="#rates" className={`transition hover:text-[#C9A96E] ${scrolled ? "aq-muted" : ""}`}>Rates</a>
            <Link href={advisorMode ? "/dossier?advisor=1" : "/dossier"} className={`transition hover:text-[#C9A96E] ${scrolled ? "aq-muted" : ""}`}>
              Dossier
            </Link>
            {!advisorMode && (
              <Link href="/trade" className={`transition hover:opacity-80 ${scrolled ? "aq-accent" : "text-[#C9A96E]"}`}>
                Advisors
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openDrawer()}
              className="rounded-full bg-[#C9A96E] px-4 sm:px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#090A0C] transition hover:opacity-90"
            >
              Inquire
            </button>
          </div>
        </div>
      </header>

      {/* 3-Stage Pinned Scroll-Driven Multi-Image Portal Zoom Hero */}
      <PortalZoomHero onOpenConcierge={() => openDrawer()} />

      {/* Quiet, Serene Estate Essence Strip */}
      <section data-section="estate_overview" className="border-b aq-border py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 space-y-10">
          <div className="mx-auto max-w-3xl text-center space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] aq-accent">
              The Arch 2640 · West End, Anguilla
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl aq-ink font-normal leading-tight">
              AQUIA Anguilla — 15,000 sq. ft. 7-Bedroom Oceanfront Estate
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center">
            {[
              ["15,000", "Square Feet Oceanfront"],
              ["7 Bedrooms", "9.5 Bathrooms · Sleeps 13"],
              ["2 Pools, Spa & Hot Tub", "Outdoor Infinity Pool · Indoor Cold Spa Pool & Hot Tub"],
              ["Save up to 17%", "By Booking Direct"],
            ].map(([big, label]) => (
              <div key={big} className="space-y-2">
                <p className="font-serif text-2xl sm:text-3xl aq-accent leading-snug">{big}</p>
                <p className="text-sm sm:text-base aq-muted leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Two-Building Compound Explorer (with Phase 2 Floorplan/360° Hooks) */}
      <ElevationExplorer />

      {/* Full-Bleed Oceanfront Horizon Interlude (Mobile Portrait Gyroscope Viewfinder) */}
      <section ref={interludeRef} data-section="oceanfront_interlude" className="w-full max-w-full">
        <TiltPanImage
          src={SITE.photos.infinityHorizon}
          alt="AQUIA Anguilla Private Oceanfront Point — On the Water on 3 Sides with 360-Degree Ocean Views"
          overscan={1.58}
          className="h-[74svh] min-h-[460px] sm:h-[56vh] sm:min-h-[380px] w-full flex items-center justify-center"
        >
          <div className="pointer-events-none absolute inset-0 z-10 bg-black/45" />
          <div className="pointer-events-none relative z-20 max-w-2xl px-6 text-center space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C9A96E]">
              5.0 · Verified Guest Reviews Across Airbnb, Vrbo &amp; Booking.com · Top 5% on Airbnb
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#F3EFE6] font-normal leading-tight">
              On the Water on 3 Sides — Ocean Views From Almost Everywhere.
            </h2>
          </div>
        </TiltPanImage>
      </section>

      {/* Water & Beach Access Clarity (Answers the #1 Oceanfront Buyer Question) */}
      <section data-section="beaches_access" className="border-b aq-border py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 text-center sm:text-left">
            {[
              ["2-Min Walk · White-Sand Beach", "Quiet, uncrowded powder-white sand beach just a 2-minute walk from AQUIA"],
              ["4 Min · Meads Bay", "Award-winning powder-white beach, Blanchards, Straw Hat & Four Seasons"],
              ["5 Min · Rendezvous Bay & Shoal Bay West", "Award-winning calm turquoise beaches just a couple minutes' drive away"],
              ["6 Min · Maundays Bay", "Calm crescent swimming beach & Cap Juluca fine dining"],
            ].map(([title, desc]) => (
              <div key={title} className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] aq-accent">{title}</p>
                <p className="text-xs sm:text-sm aq-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serene Smart Estate Living */}
      <SmartEstateShowcase />

      {/* 7 Suites (Clean Horizontal Swipe on Phones, Breathable Grid on Desktop) */}
      <section id="suites" className="border-t aq-border py-20 md:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] aq-accent">
              Accommodations
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl aq-ink font-normal">
              Six Super-King Suites &amp; One Private Single
            </h2>
          </div>

          <div className="-mx-5 sm:mx-0 flex gap-3 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory aq-no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible">
            {SUITES.map((s) => (
              <div
                key={s.title}
                className="w-[94vw] sm:w-auto sm:max-w-none shrink-0 snap-center overflow-hidden rounded-none sm:rounded-2xl border-y sm:border aq-border aq-elevated"
              >
                <div className="h-64 sm:h-56 overflow-hidden">
                  <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="font-serif text-xl aq-ink">{s.title}</h3>
                  <p className="text-xs aq-muted leading-relaxed">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <BedroomPlanner />
        </div>
      </section>

      {/* Four Oceanfront Dining Venues */}
      <section id="dining" className="border-t aq-border py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] aq-accent">
              Culinary &amp; Dining
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl aq-ink font-normal">
              Four Distinct Oceanfront Venues
            </h2>
            <p className="text-sm sm:text-base aq-muted">
              Daily complimentary breakfast, with private chef and in-villa room service available at all times.
            </p>
          </div>

          <div className="-mx-5 sm:mx-0 grid gap-6 sm:grid-cols-2">
            {DINING.map((d) => (
              <div key={d.name} className="min-w-0 overflow-hidden rounded-none sm:rounded-2xl border-y sm:border aq-border aq-elevated">
                <TiltPanImage
                  src={d.image}
                  alt={d.name}
                  overscan={1.48}
                  className="aspect-[4/5] sm:aspect-auto sm:h-64 w-full"
                />
                <div className="p-6 space-y-1.5">
                  <h3 className="font-serif text-2xl aq-ink">{d.name}</h3>
                  <p className="text-sm aq-muted leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Per-Night Direct Rates & Save Up to 17% Calculator */}
      <section id="rates" className="border-t aq-border py-20 md:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <RateExplorer onCurateStay={(dates) => openDrawer(dates)} />
        </div>
      </section>

      {/* Curated Gallery */}
      <section id="gallery" className="border-t aq-border py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] aq-accent">
              Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl aq-ink font-normal">
              Inside AQUIA
            </h2>
          </div>
          <PhotoGallery />
        </div>
      </section>

      {/* Minimal Editorial Footer with Signature Travertine & 3D Brass Plaque */}
      <footer className="border-t aq-border py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 space-y-10">
          <div className="flex justify-center">
            <AquiaBrassSign variant="plaque" />
          </div>
          <nav aria-label="Explore Anguilla & Estate Guides" className="border-t aq-border pt-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent mb-3 text-center sm:text-left">
              Explore Anguilla &amp; Estate Guides
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-x-6 gap-y-2.5 text-xs aq-muted">
              <Link href="/anguilla/7-bedroom-oceanfront-estate" className="hover:aq-accent transition">
                7-Bedroom Oceanfront Estate
              </Link>
              <Link href="/anguilla/festive-christmas-new-years-villa" className="hover:aq-accent transition">
                Festive &amp; New Year&apos;s 2027–2029
              </Link>
              <Link href="/anguilla/getting-here-sxm-to-axa" className="hover:aq-accent transition">
                Private Jet (AXA) &amp; SXM Transfers
              </Link>
              <Link href="/anguilla/dining-beaches-concierge/" className="hover:aq-accent transition">
                West End Dining &amp; Beaches
              </Link>
              <Link href="/guides/" className="hover:aq-accent transition">
                2027 Anguilla Planning Guides (10)
              </Link>
              <Link href="/anguilla/st-barths-villa-alternative/" className="hover:aq-accent transition">
                St. Barths Villa Alternative
              </Link>
              <Link href="/concierge/" className="hover:aq-accent transition">
                Pre-Arrival Concierge &amp; Stay Designer
              </Link>
            </div>
          </nav>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-t aq-border pt-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] aq-muted">
            {advisorMode
              ? "AQUIA · West End, Anguilla"
              : "AQUIA · West End, Anguilla · Operated by Vastward Ltd."}
          </p>
          <div className="flex flex-wrap gap-5 font-mono text-[10px] uppercase tracking-[0.18em] aq-muted">
            <Link href={advisorMode ? "/dossier?advisor=1" : "/dossier"} className="hover:aq-accent">
              Estate Dossier
            </Link>
            <Link href="/welcome" className="hover:aq-accent">
              Compendium
            </Link>
            <Link href="/terms" className="hover:aq-accent">
              Terms
            </Link>
            <Link href="/privacy" className="hover:aq-accent">
              Privacy
            </Link>
            {!advisorMode && (
              <>
                <Link href="/trade" className="hover:aq-accent">
                  Advisors
                </Link>
                <a href={`mailto:${SITE.conciergeEmail}`} className="aq-accent">
                  {SITE.conciergeEmail}
                </a>
              </>
            )}
          </div>
          </div>
        </div>
      </footer>

      {/* Mobile-First Sticky Bottom Action Bar (Reveals cleanly after scrolling past Hero to avoid first-paint CTA echo) */}
      {!advisorMode && (
        <div
          className={`fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between border-t aq-border px-4 py-3 backdrop-blur-md transition-all duration-300 md:hidden ${
            scrolledPastHero
              ? "translate-y-0 opacity-100"
              : "translate-y-full opacity-0 pointer-events-none"
          }`}
          style={{ backgroundColor: "var(--aq-nav-bg)" }}
        >
          <div>
            <p className="font-serif text-base aq-ink leading-none">From $5,800 / night</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] aq-accent mt-1">
              Save up to 17% Direct
            </p>
          </div>
          <a
            href={SITE.bookingEngineBase}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#C9A96E] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#090A0C]"
          >
            Book Direct
          </a>
        </div>
      )}

      <ConciergeDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialCheckIn={drawerDates.checkIn}
        initialCheckOut={drawerDates.checkOut}
        advisorMode={advisorMode}
      />
    </div>
  );
}
