"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

/**
 * GA4 loader plus click measurement for the two conversion paths that matter on
 * this site: a phone tap and an email tap. Links are detected by delegation so
 * every `tel:`/`mailto:` on every page is covered without touching each one.
 *
 * Renders nothing unless NEXT_PUBLIC_GA_ID is defined at build time.
 */
export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.('a[href^="tel:"], a[href^="mailto:"]');
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      trackEvent(href.startsWith("tel:") ? "phone_click" : "email_click", {
        link_url: href,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}

export default GoogleAnalytics;
