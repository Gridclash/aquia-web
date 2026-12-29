"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

export const GA4_ID = "G-LX6L59ZM88";
export const CLARITY_ID = "100q3bl4ult";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

function getSectionName(el: Element, idx: number): string {
  const explicit = el.getAttribute("data-section") || el.id;
  if (explicit) return explicit.toLowerCase().replace(/[^a-z0-9_-]+/g, "_").slice(0, 48);
  const heading = el.querySelector("h1, h2, h3")?.textContent?.trim();
  if (heading) {
    return heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "")
      .slice(0, 48);
  }
  return `section_${idx + 1}`;
}

export default function AnalyticsTracker() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor || typeof window.gtag !== "function") return;
      const href = anchor.href || "";
      const label = (anchor.textContent || "").trim().slice(0, 80);

      const safeHref = href.split("?")[0];

      if (href.includes("guestybookings.com") || href.includes("book.aquia.ai")) {
        window.gtag("event", "book_direct_click", { link_url: safeHref, link_text: label });
      } else if (href.includes("wa.me/")) {
        const isWire = /wire/i.test(href) || /wire/i.test(label);
        window.gtag("event", isWire ? "bank_wire_click" : "whatsapp_click", { link_url: safeHref, link_text: label });
      } else if (href.startsWith("mailto:")) {
        const isFestive = /festive/i.test(href) || /festive/i.test(label);
        const isWire = /wire/i.test(href) || /wire/i.test(label);
        window.gtag("event", isFestive ? "festive_request_click" : isWire ? "bank_wire_click" : "email_concierge_click", {
          link_url: safeHref,
          link_text: label,
        });
      } else if (/\.(pdf|csv|json)(\?|$)/i.test(href)) {
        window.gtag("event", "trade_download_click", { link_url: safeHref, link_text: label });
      }
    };

    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;

    const elements = Array.from(document.querySelectorAll("section, [data-section]")).filter(
      (el, i, arr) => arr.indexOf(el) === i
    );
    const names = new Map<Element, string>();
    const visibleSince = new Map<string, number>();
    const totalMs = new Map<string, number>();
    const viewedSent = new Set<string>();
    const viewTimers = new Map<string, number>();

    elements.forEach((el, idx) => {
      names.set(el, getSectionName(el, idx));
    });

    const pauseAll = () => {
      const now = performance.now();
      visibleSince.forEach((start, name) => {
        totalMs.set(name, (totalMs.get(name) || 0) + Math.max(0, now - start));
      });
      visibleSince.clear();
    };

    const flushDwell = () => {
      pauseAll();
      if (typeof window.gtag !== "function") return;
      totalMs.forEach((ms, name) => {
        const seconds = Math.round(ms / 1000);
        if (seconds >= 2) {
          window.gtag?.("event", "section_dwell", {
            section_id: name,
            dwell_seconds: seconds,
            page_path: pathname,
          });
        }
      });
      totalMs.clear();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const now = performance.now();
        for (const entry of entries) {
          const name = names.get(entry.target);
          if (!name) continue;
          if (entry.isIntersecting && !document.hidden) {
            if (!visibleSince.has(name)) {
              visibleSince.set(name, now);
            }
            if (!viewedSent.has(name) && !viewTimers.has(name)) {
              const timerId = window.setTimeout(() => {
                viewTimers.delete(name);
                if (visibleSince.has(name) && !viewedSent.has(name)) {
                  viewedSent.add(name);
                  window.gtag?.("event", "section_view", {
                    section_id: name,
                    page_path: pathname,
                  });
                }
              }, 1500);
              viewTimers.set(name, timerId);
            }
          } else {
            const start = visibleSince.get(name);
            if (start !== undefined) {
              totalMs.set(name, (totalMs.get(name) || 0) + Math.max(0, now - start));
              visibleSince.delete(name);
            }
            const timerId = viewTimers.get(name);
            if (timerId !== undefined) {
              window.clearTimeout(timerId);
              viewTimers.delete(name);
            }
          }
        }
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => observer.observe(el));

    const milestones = [25, 50, 75, 100];
    const hitMilestones = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.round((window.scrollY / maxScroll) * 100));
      for (const m of milestones) {
        if (pct >= m && !hitMilestones.has(m)) {
          hitMilestones.add(m);
          window.gtag?.("event", "scroll_milestone", {
            percent_scrolled: m,
            page_path: pathname,
          });
        }
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        flushDwell();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flushDwell);

    return () => {
      flushDwell();
      viewTimers.forEach((id) => window.clearTimeout(id));
      viewTimers.clear();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flushDwell);
    };
  }, [pathname]);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
      <Script id="aquia-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          var params = new URLSearchParams(window.location.search);
          var allowed = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','utm_source_platform','gclid','fbclid'];
          var safeParams = new URLSearchParams();
          allowed.forEach(function(k){ var v = params.get(k); if (v) safeParams.set(k, v); });
          var qs = safeParams.toString();
          var cleanUrl = window.location.origin + window.location.pathname + (qs ? '?' + qs : '');
          gtag('config', '${GA4_ID}', { anonymize_ip: true, page_location: cleanUrl });
        `}
      </Script>
      <Script id="aquia-clarity-init" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_ID}");
        `}
      </Script>
    </>
  );
}
