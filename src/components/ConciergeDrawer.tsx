"use client";

import { useEffect, useState } from "react";
import { SITE, buildGuestyDeepLink } from "@/config/site";

const PREFERENCES = [
  "Bank Wire Payment (Extra 2% Off Direct Stay)",
  "Private Boat Charter Transfer from Sint Maarten (SXM)",
  "Anguilla (AXA) Private Aviation FBO Meet & Greet",
  "Private Chef & Bespoke Cellar Provisioning",
  "In-Villa Wellness & Spa Practitioners",
  "Dedicated Island Vehicles Delivered to Compound",
  "Travel Advisor / Family Office Enquiry",
] as const;

export default function ConciergeDrawer({
  open,
  onClose,
  initialCheckIn = "2027-01-10",
  initialCheckOut = "2027-01-15",
  advisorMode = false,
}: {
  open: boolean;
  onClose: () => void;
  initialCheckIn?: string;
  initialCheckOut?: string;
  advisorMode?: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [callbackTz, setCallbackTz] = useState("EST (New York)");
  const [flexible, setFlexible] = useState(false);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [adults, setAdults] = useState(8);
  const [children, setChildren] = useState(0);
  const [staff, setStaff] = useState(0);
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<"idle" | "sent" | "fallback">("idle");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCheckIn(initialCheckIn);
    setCheckOut(initialCheckOut);
  }, [initialCheckIn, initialCheckOut]);

  if (!open) return null;

  const togglePref = (pref: string) => {
    setSelectedPrefs((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setError("Please enter your name and a valid email address.");
      return;
    }
    if (!flexible && checkOut <= checkIn) {
      setError("Departure date must be after arrival date.");
      return;
    }
    setError("");
    setSending(true);
    try {
      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbw--ubZfW171yntqV-3nkrg_OqAMpIRFrL-ikiCrwtKPguag4UI5p1QxWT2slYQPgnX/exec",
        {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            _subject: `AQUIA Anguilla Direct Stay Brief — ${name} (${flexible ? "Flexible Dates" : `${checkIn} to ${checkOut}`})`,
            name,
            email,
            phone: phone || "Not provided",
            callback_timezone: callbackTz,
            dates: flexible ? "Flexible Dates" : `${checkIn} to ${checkOut}`,
            party: `${adults} Adults, ${children} Children, ${staff} Staff/Security`,
            preferences: selectedPrefs.length ? selectedPrefs.join("; ") : "None specified",
            notes: notes || "None",
          }),
        }
      );
      setDeliveryStatus(res.ok ? "sent" : "fallback");
    } catch {
      setDeliveryStatus("fallback");
    } finally {
      setSending(false);
      setSubmitted(true);
    }
  };

  const totalGuests = Math.min(13, adults + children);
  const guestyUrl = buildGuestyDeepLink(checkIn, checkOut, totalGuests);
  const whatsappBriefUrl = `https://wa.me/17866229479?text=${encodeURIComponent(
    [
      `Hello AQUIA Concierge${name ? ` — ${name}` : ""}`,
      `Dates: ${flexible ? "Flexible" : `${checkIn} to ${checkOut}`}`,
      `Party: ${adults} Adults${children ? `, ${children} Children` : ""}${staff ? `, ${staff} Staff` : ""}`,
      `Preferred callback time zone: ${callbackTz}`,
      selectedPrefs.length ? `Arrangements: ${selectedPrefs.join("; ")}` : null,
      notes ? `Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  )}`;
  const mailSubject = encodeURIComponent(
    `AQUIA Anguilla Direct Stay Brief — ${name} (${flexible ? "Flexible Dates" : `${checkIn} to ${checkOut}`})`
  );
  const mailBody = encodeURIComponent(
    [
      `Guest / Advisor: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Dates: ${flexible ? "Flexible Dates" : `${checkIn} to ${checkOut}`}`,
      `Party: ${adults} Adults, ${children} Children, ${staff} Staff/Security`,
      selectedPrefs.length ? `Preferences:\n- ${selectedPrefs.join("\n- ")}` : null,
      notes ? `Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Curate Your Stay Concierge Drawer"
    >
      <div className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l aq-border aq-bg p-6 md:p-8 shadow-2xl">
        <div className="flex items-start justify-between border-b aq-border pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] aq-accent">
              Direct Estate Desk · Vastward Ltd, West End Anguilla
            </p>
            <h2 className="font-serif text-3xl aq-ink mt-1">Curate Your Stay</h2>
            <p className="mt-1 text-xs aq-muted">
              Speak directly with the AQUIA estate manager · {SITE.conciergePhone}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="rounded-full border aq-border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] aq-muted hover:border-[#C9A96E] hover:aq-ink"
          >
            Close
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-[#C9A96E]/45 aq-elevated p-6 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
                {deliveryStatus === "sent" ? "Direct Brief Sent to AQUIA Estate Desk" : "Curated Brief Prepared"}
              </p>
              <h3 className="font-serif text-2xl aq-ink">
                {deliveryStatus === "sent"
                  ? `Thank you, ${name}. Your AQUIA stay brief has been delivered to stay@aquia.ai.`
                  : `Thank you, ${name}. Your AQUIA stay brief is ready.`}
              </h3>
              <div className="space-y-1.5 border-t aq-border pt-4 font-mono text-xs aq-muted">
                <div>
                  DATES: <span className="aq-ink">{flexible ? "Flexible Dates" : `${checkIn} → ${checkOut}`}</span>
                </div>
                <div>
                  PARTY: <span className="aq-ink">{adults} Adults · {children} Children · {staff} Staff/Security</span>
                </div>
                {selectedPrefs.length > 0 && (
                  <div className="pt-2">
                    <span className="block mb-1">BESPOKE ARRANGEMENTS:</span>
                    <ul className="space-y-1 aq-ink">
                      {selectedPrefs.map((p) => (
                        <li key={p}>— {p}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {!advisorMode && (
                <>
                  <a
                    href={guestyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center rounded-full bg-[#C9A96E] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#090A0C]"
                  >
                    View Instant Direct Rate &amp; Reserve (Save up to 17%)
                  </a>
                  <a
                    href={whatsappBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center rounded-full border border-[#C9A96E] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] aq-accent hover:bg-[#C9A96E]/10"
                  >
                    Send Brief via WhatsApp Concierge
                  </a>
                  <a
                    href={`mailto:${SITE.conciergeEmail}?subject=${mailSubject}&body=${mailBody}`}
                    className="flex w-full items-center justify-center rounded-full border aq-border px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] aq-ink hover:border-[#C9A96E]"
                  >
                    Send Brief Directly to AQUIA Concierge Desk
                  </a>
                </>
              )}
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="font-mono text-[10px] uppercase tracking-[0.18em] aq-muted hover:aq-ink py-2"
              >
                Edit Brief Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {/* Dates + Flexible Toggle */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-mono text-[10px] uppercase tracking-[0.2em] aq-muted">
                  Target Arrival &amp; Departure
                </label>
                <button
                  type="button"
                  onClick={() => setFlexible((f) => !f)}
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                    flexible
                      ? "border-[#C9A96E] bg-[#C9A96E]/15 aq-accent"
                      : "aq-border aq-muted"
                  }`}
                >
                  {flexible ? "Flexible Dates: On" : "Flexible Dates"}
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border aq-border aq-elevated px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] aq-muted">
                    Prefer a Private Callback?
                  </p>
                  <p className="text-xs aq-ink mt-0.5">Select your time zone for our estate manager</p>
                </div>
                <select
                  value={callbackTz}
                  onChange={(e) => setCallbackTz(e.target.value)}
                  className="rounded-lg border aq-border aq-bg px-2.5 py-1.5 text-xs aq-ink focus:border-[#C9A96E] focus:outline-none"
                >
                  <option>EST (New York)</option>
                  <option>PST (Los Angeles)</option>
                  <option>GMT (London)</option>
                  <option>CET (Zurich / Paris)</option>
                  <option>AST (Anguilla)</option>
                </select>
              </div>

              {!flexible && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] aq-muted mb-1">
                      Arrival
                    </span>
                    <input
                      type="date"
                      min="2027-01-02"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-lg border aq-border aq-elevated px-3 py-2.5 text-sm aq-ink focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] aq-muted mb-1">
                      Departure
                    </span>
                    <input
                      type="date"
                      min={checkIn}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-lg border aq-border aq-elevated px-3 py-2.5 text-sm aq-ink focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Guest Composition */}
            <div className="space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] aq-muted">
                Guest Composition (Up to 13 Guests · 7 Bedrooms)
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["Adults", adults, setAdults, 1, 13],
                  ["Children", children, setChildren, 0, 10],
                  ["Staff / Sec.", staff, setStaff, 0, 4],
                ].map(([label, val, setter, min, max]) => (
                  <div key={String(label)} className="rounded-xl border aq-border aq-elevated p-3 text-center">
                    <div className="font-mono text-[9px] uppercase tracking-[0.16em] aq-muted">
                      {String(label)}
                    </div>
                    <div className="mt-2 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => (setter as React.Dispatch<React.SetStateAction<number>>)(Math.max(Number(min), Number(val) - 1))}
                        className="h-7 w-7 rounded-full border aq-border font-mono text-xs aq-ink"
                      >
                        -
                      </button>
                      <span className="font-mono text-sm font-semibold aq-ink">{Number(val)}</span>
                      <button
                        type="button"
                        onClick={() => (setter as React.Dispatch<React.SetStateAction<number>>)(Math.min(Number(max), Number(val) + 1))}
                        className="h-7 w-7 rounded-full border aq-border font-mono text-xs aq-ink"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bespoke Pre-Arrival Preferences (Zero Emojis) */}
            <div className="space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] aq-muted">
                Bespoke Pre-Arrival Preferences
              </p>
              <div className="flex flex-wrap gap-2">
                {PREFERENCES.map((pref) => {
                  const active = selectedPrefs.includes(pref);
                  return (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => togglePref(pref)}
                      className={`rounded-full border px-3.5 py-2 text-left text-xs transition ${
                        active
                          ? "border-[#C9A96E] bg-[#C9A96E]/15 aq-ink"
                          : "aq-border aq-muted hover:border-[#C9A96E]/60"
                      }`}
                    >
                      {pref}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Full Name or Family Office *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border aq-border aq-elevated px-3.5 py-3 text-sm aq-ink focus:border-[#C9A96E] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border aq-border aq-elevated px-3.5 py-3 text-sm aq-ink focus:border-[#C9A96E] focus:outline-none"
              />
            </div>
            <input
              type="tel"
              placeholder="Direct Phone or WhatsApp (Optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border aq-border aq-elevated px-3.5 py-3 text-sm aq-ink focus:border-[#C9A96E] focus:outline-none"
            />
            <textarea
              rows={3}
              placeholder="Special celebrations, dietary requests, private aviation tail number, or yacht preferences..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border aq-border aq-elevated px-3.5 py-3 text-sm aq-ink focus:border-[#C9A96E] focus:outline-none"
            />

            {error && (
              <p className="font-mono text-xs text-red-400">{error}</p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#C9A96E] px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#090A0C] transition hover:opacity-90"
            >
              {sending ? "Sending Brief to AQUIA Estate Desk…" : "Send Direct Stay Brief (Save up to 17%)"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
