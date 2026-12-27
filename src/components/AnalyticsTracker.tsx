"use client";

import { useEffect } from "react";
import Script from "next/script";

export const GA4_ID = "G-LX6L59ZM88";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function AnalyticsTracker() {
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
    </>
  );
}
