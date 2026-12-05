/**
 * Thin wrapper around gtag so the rest of the app never has to check whether
 * analytics is configured. When `NEXT_PUBLIC_GA_ID` is absent at build time
 * the script is not loaded at all and every call here is a no-op.
 */

type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

export function trackEvent(
  name: string,
  params: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  if (typeof w.gtag !== "function") return;
  w.gtag("event", name, params);
}
